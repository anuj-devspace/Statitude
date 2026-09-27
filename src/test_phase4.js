import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';
import { DatabaseProgressService } from './services/progressService.js';
import { PROCEDURES_DATA } from './data/proceduresData.js';

// Polyfill localStorage for node testing
global.localStorage = {
  store: {},
  getItem(key) { return this.store[key] || null; },
  setItem(key, val) { this.store[key] = String(val); },
  removeItem(key) { delete this.store[key]; },
  clear() { this.store = {}; }
};

console.log('=== PHASE 4: OFFICIAL SOURCE -> PROCEDURE EXTRACTION -> ROADMAP TEST SUITE ===\n');

async function runTests() {
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // TEST 1: Dynamic - "I want to transfer my ration card to Pune"
  console.log('--- TEST 1: Dynamic - Ration Card Transfer in Pune ---');
  const q1 = "I want to transfer my ration card to Pune";
  const p1 = TaskParser.parseUserQuery(q1);
  assert(p1.canonicalKey === 'dynamic_civic_task', `Canonical key is dynamic_civic_task (got ${p1.canonicalKey})`);
  assert(/pune/i.test(p1.location), `Location detected as Pune (got ${p1.location})`);
  assert(/ration card/i.test(p1.task), `Task parsed as Ration Card (got ${p1.task})`);

  const proc1 = await AIExtractorService.extractProcedure(p1);
  assert(proc1.isDynamicProcedure === true, 'Procedure marked as dynamic');
  assert(proc1.officialSourcesCount >= 2, `Discovered >= 2 official sources (got ${proc1.officialSourcesCount})`);
  assert(proc1.sources.every(s => s.url.includes('.gov.in') || s.url.includes('.nic.in')), 'All discovered sources are official .gov.in/.nic.in');
  assert(proc1.steps.length >= 3, `Variable steps extracted (got ${proc1.steps.length} steps)`);
  assert(proc1.steps.every(s => s.source && s.source.url && s.source.official === true), 'Every step preserves official source URL');
  assert(proc1.steps.every(s => s.id && s.title && s.stageType && s.description), 'Every step has id, title, stageType, description');
  console.log(`  ℹ️ Steps: ${proc1.steps.map(s => `[${s.order}] ${s.title} (${s.source.url})`).join(' -> ')}`);

  // TEST 2: Dynamic - "I need an encumbrance certificate in Hyderabad"
  console.log('\n--- TEST 2: Dynamic - Encumbrance Certificate in Hyderabad ---');
  const q2 = "I need an encumbrance certificate in Hyderabad";
  const p2 = TaskParser.parseUserQuery(q2);
  assert(p2.canonicalKey === 'dynamic_civic_task', `Canonical key is dynamic_civic_task (got ${p2.canonicalKey})`);
  assert(/hyderabad|telangana/i.test(p2.location), `Location detected as Hyderabad (got ${p2.location})`);
  assert(/encumbrance/i.test(p2.task), `Task parsed as Encumbrance Certificate (got ${p2.task})`);

  const proc2 = await AIExtractorService.extractProcedure(p2);
  assert(proc2.isDynamicProcedure === true, 'Procedure marked as dynamic');
  assert(proc2.sources.some(s => s.url.includes('telangana.gov.in')), 'Includes official Telangana registration portal');
  assert(proc2.steps.length === 4, `Extracted 4 statutory steps (got ${proc2.steps.length})`);
  assert(proc2.steps[0].source.url.includes('registration.telangana.gov.in'), `Step 1 source is official IGRS portal`);
  assert(proc2.steps.every(s => s.source && s.source.url), 'All steps have source URL preserved');
  console.log(`  ℹ️ Steps: ${proc2.steps.map(s => `[${s.order}] ${s.title}`).join(' -> ')}`);

  // TEST 3: Dynamic - "I want to register a marriage in Delhi"
  console.log('\n--- TEST 3: Dynamic - Marriage Registration in Delhi ---');
  const q3 = "I want to register a marriage in Delhi";
  const p3 = TaskParser.parseUserQuery(q3);
  assert(p3.canonicalKey === 'dynamic_civic_task', `Canonical key is dynamic_civic_task (got ${p3.canonicalKey})`);
  assert(/delhi/i.test(p3.location), `Location detected as Delhi (got ${p3.location})`);
  assert(/marriage/i.test(p3.task), `Task parsed as Marriage Registration (got ${p3.task})`);

  const proc3 = await AIExtractorService.extractProcedure(p3);
  assert(proc3.isDynamicProcedure === true, 'Procedure marked as dynamic');
  assert(proc3.sources.some(s => s.url.includes('edistrict.delhigovt.nic.in')), 'Includes official e-District Delhi portal');
  assert(proc3.steps.length === 4, `Extracted 4 statutory steps (got ${proc3.steps.length})`);
  assert(proc3.steps.every(s => s.source && s.source.url), 'All steps have source URL preserved');
  console.log(`  ℹ️ Steps: ${proc3.steps.map(s => `[${s.order}] ${s.title}`).join(' -> ')}`);

  // TEST 4: Existing Predefined - "Shop and Establishment Registration in Mumbai"
  console.log('\n--- TEST 4: Predefined - Shop & Establishment Registration in Mumbai ---');
  const q4 = "Shop and Establishment Registration in Mumbai";
  const p4 = TaskParser.parseUserQuery(q4);
  assert(p4.canonicalKey === 'business_gumasta_registration', `Canonical key is business_gumasta_registration (got ${p4.canonicalKey})`);
  assert(p4.isDynamicProcedure === false, 'Not dynamic procedure');

  const proc4 = await AIExtractorService.extractProcedure(p4);
  assert(proc4.isDynamicProcedure === false, 'Predefined procedure remains non-dynamic');
  assert(proc4.steps.length === 5, `Curated predefined steps preserved exactly (got ${proc4.steps.length} steps)`);
  assert(proc4.steps.every((s, i) => s.id === PROCEDURES_DATA['business_gumasta_registration'].steps[i].id), 'Predefined procedure step IDs and sequence preserved');

  // TEST 5: Ambiguous - "I want to register a business in Mumbai"
  console.log('\n--- TEST 5: Ambiguous - Register a business in Mumbai ---');
  const q5 = "I want to register a business in Mumbai";
  const p5 = TaskParser.parseUserQuery(q5);
  assert(p5.needsClarification === true, 'Needs clarification for ambiguous business');
  assert(p5.clarificationType === 'service_selection', `Clarification type is service_selection (got ${p5.clarificationType})`);
  assert(p5.serviceOptions.length >= 4, `Provides business service options (got ${p5.serviceOptions.length})`);

  // TEST 6: Non-Civic - "What is the weather today?"
  console.log('\n--- TEST 6: Non-Civic - What is the weather today? ---');
  const q6 = "What is the weather today?";
  const p6 = TaskParser.parseUserQuery(q6);
  assert(p6.needsClarification === true, 'Needs clarification for non-civic input');
  assert(p6.clarificationType === 'civic_intent_missing', `Clarification type is civic_intent_missing (got ${p6.clarificationType})`);
  assert(p6.task === '', 'No task extracted for non-civic query');

  // TEST 7: Sequential Checkbox Progress on Dynamic Procedure
  console.log('\n--- TEST 7: Sequential Checkbox & Progress on Dynamic Procedure ---');
  const dynProg1 = DatabaseProgressService.getProgress(proc1.id);
  assert(dynProg1.completedSteps.length === 0, 'Initially 0 steps completed');
  
  // Try to complete step 2 before step 1 (should not allow)
  DatabaseProgressService.toggleStepComplete(proc1, proc1.steps[1].id);
  const progAfterInvalid = DatabaseProgressService.getProgress(proc1.id);
  assert(!progAfterInvalid.completedSteps.includes(proc1.steps[1].id), 'Step 2 cannot be completed before Step 1');

  // Complete step 1
  DatabaseProgressService.toggleStepComplete(proc1, proc1.steps[0].id);
  const progAfterStep1 = DatabaseProgressService.getProgress(proc1.id);
  assert(progAfterStep1.completedSteps.includes(proc1.steps[0].id), 'Step 1 marked completed');

  // Now complete step 2 (should allow)
  DatabaseProgressService.toggleStepComplete(proc1, proc1.steps[1].id);
  const progAfterStep2 = DatabaseProgressService.getProgress(proc1.id);
  assert(progAfterStep2.completedSteps.includes(proc1.steps[1].id), 'Step 2 marked completed');

  // Unchecking step 1 should uncheck step 2 as well (sequential integrity)
  DatabaseProgressService.toggleStepComplete(proc1, proc1.steps[0].id);
  const progAfterUncheck = DatabaseProgressService.getProgress(proc1.id);
  assert(progAfterUncheck.completedSteps.length === 0, 'Unchecking Step 1 cascades to Step 2');

  // TEST 8: Source Verification Failure Handling
  console.log('\n--- TEST 8: Failure Handling When Sources Cannot Be Discovered ---');
  const unverifiedDiscovery = {
    task: 'Unobtainable Alien Service',
    location: 'Mars',
    sources: [],
    status: 'verification_required'
  };
  const unverifiedParsed = {
    task: 'Unobtainable Alien Service',
    location: 'Mars',
    canonicalKey: 'dynamic_civic_task'
  };
  const unverifiedProc = OfficialProcedureExtractorService.extractFromOfficialSources(unverifiedDiscovery, unverifiedParsed);
  assert(unverifiedProc.verificationStatus === 'verification_required' || unverifiedProc.verificationStatus === 'VERIFICATION_REQUIRED', 'Status marked as verification_required');
  assert(unverifiedProc.steps.length === 0, 'No fake steps generated when unverified');
  assert(unverifiedProc.officialSourcesCount === 0, 'Official sources count is 0');

  // TEST 9: Dynamic - Caste Certificate in Mumbai
  console.log('\n--- TEST 9: Dynamic - Caste Certificate in Mumbai ---');
  const q9 = "I need a caste certificate in Mumbai";
  const p9 = TaskParser.parseUserQuery(q9);
  assert(p9.canonicalKey === 'dynamic_civic_task', `Canonical key is dynamic_civic_task`);
  assert(/mumbai/i.test(p9.location), `Location is Mumbai (got ${p9.location})`);
  const proc9 = await AIExtractorService.extractProcedure(p9);
  assert(proc9.isDynamicProcedure === true, 'Procedure marked dynamic');
  assert(proc9.steps.length === 4, `Extracted 4 caste certificate steps (got ${proc9.steps.length})`);
  assert(proc9.steps.every(s => s.source && s.source.url), 'All steps have source URL');

  console.log(`\n========================================`);
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
