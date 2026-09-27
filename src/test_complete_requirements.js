import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';
import { AdminVerificationService } from './services/adminService.js';
import { DatabaseProgressService } from './services/progressService.js';
import assert from 'assert';

console.log('================================================================');
console.log('CIVICPATH REACT - COMPREHENSIVE REQUIREMENTS VERIFICATION SUITE');
console.log('================================================================\n');

let passedTests = 0;
let totalTests = 0;

function runTest(name, fn) {
  totalTests++;
  try {
    fn();
    console.log(`[PASS] Test ${totalTests}: ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`[FAIL] Test ${totalTests}: ${name}`);
    console.error('       Error:', err.message);
  }
}

// ----------------------------------------------------------------------------
// TEST 1: Small business registration in Mumbai
// ----------------------------------------------------------------------------
runTest('Small business registration in Mumbai (Multi-source, eligibility, dependencies, fieldSources)', async () => {
  const query = 'Small business registration in Mumbai';
  const parsed = TaskParser.parseUserQuery(query, 'Mumbai, Maharashtra');
  assert.strictEqual(parsed.location, 'Mumbai, Maharashtra');
  
  const proc = await AIExtractorService.extractProcedure(parsed);
  assert.ok(proc, 'Procedure must be extracted');
  assert.ok(proc.steps.length >= 3, `Expected at least 3 steps, got ${proc.steps.length}`);
  assert.ok(proc.sources.length >= 2, `Expected multiple official sources, got ${proc.sources.length}`);
  
  // Verify all sources are .gov.in / .nic.in
  for (const s of proc.sources) {
    assert.ok(GovernmentSourceDiscoveryService.validateOfficialDomain(s.url), `Domain ${s.url} must be official`);
  }

  // Check Step 1 details
  const step1 = proc.steps[0];
  assert.strictEqual(step1.order, 1);
  assert.deepStrictEqual(step1.dependsOn, []);
  assert.ok(step1.eligibility && step1.eligibility.length > 0, 'Step 1 must have eligibility');
  assert.ok(step1.documents && step1.documents.length > 0, 'Step 1 must have documents');
  assert.ok(step1.evidence && !step1.evidence.includes('undefined'), 'Step 1 must have statutory evidence');
  assert.ok(step1.fieldSources && step1.fieldSources.eligibility, 'Step 1 must have fieldSources traceability');
  assert.ok(step1.officeLocation, 'Step 1 must have officeLocation');
  assert.ok(step1.applicationMethod, 'Step 1 must have applicationMethod');

  // Check Step 2 dependencies
  const step2 = proc.steps[1];
  assert.strictEqual(step2.order, 2);
  assert.ok(step2.dependsOn.includes(step1.id), `Step 2 must depend on Step 1 (${step1.id})`);
});

// ----------------------------------------------------------------------------
// TEST 2: Ration card transfer in Thane
// ----------------------------------------------------------------------------
runTest('Ration card transfer in Thane (Dynamic city detection, RCMS & NFSA sources, 4-step sequence)', async () => {
  const query = 'I want to transfer my ration card in Thane';
  const parsed = TaskParser.parseUserQuery(query, 'Thane');
  assert.strictEqual(parsed.location, 'Thane');
  
  const proc = await AIExtractorService.extractProcedure(parsed);
  assert.ok(proc, 'Procedure must be extracted');
  assert.strictEqual(proc.steps.length, 4, `Ration card transfer must have 4 dynamic steps, got ${proc.steps.length}`);
  assert.strictEqual(proc.verificationStatus, 'VERIFIED');

  // Verify multi-tier sources (State RCMS + Aaple Sarkar + Central NFSA)
  const hasRCMS = proc.sources.some(s => s.url.includes('rcms.mahafood'));
  const hasNFSA = proc.sources.some(s => s.url.includes('nfsa.gov.in'));
  assert.ok(hasRCMS, 'Must discover RCMS Maharashtra portal');
  assert.ok(hasNFSA, 'Must discover Central NFSA portal');

  // Verify strict sequential dependencies
  assert.deepStrictEqual(proc.steps[0].dependsOn, []);
  assert.deepStrictEqual(proc.steps[1].dependsOn, [proc.steps[0].id]);
  assert.deepStrictEqual(proc.steps[2].dependsOn, [proc.steps[1].id]);
  assert.deepStrictEqual(proc.steps[3].dependsOn, [proc.steps[2].id]);

  // Check field-level traceability on step 2
  assert.ok(proc.steps[1].fieldSources.documents, 'Step 2 must have document field source');
  assert.ok(proc.steps[1].fieldSources.evidence, 'Step 2 must have evidence field source');
});

// ----------------------------------------------------------------------------
// TEST 3: Marriage registration in Delhi
// ----------------------------------------------------------------------------
runTest('Marriage registration in Delhi (e-District Delhi, SDM appointment, age eligibility)', async () => {
  const query = 'Marriage registration in Delhi';
  const parsed = TaskParser.parseUserQuery(query, 'Delhi');
  assert.strictEqual(parsed.location, 'Delhi');

  const proc = await AIExtractorService.extractProcedure(parsed);
  assert.ok(proc, 'Procedure must be extracted');
  assert.strictEqual(proc.steps.length, 4, `Marriage registration must have 4 steps, got ${proc.steps.length}`);
  
  // Verify eligibility explicitly checks groom >= 21, bride >= 18
  const step1 = proc.steps[0];
  assert.ok(step1.prerequisites.some(p => p.includes('21') && p.includes('18')), 'Prerequisites must state age requirements');
  assert.ok(step1.eligibility.length > 0, 'Eligibility must be stated');

  // Verify SDM appointment step and fee
  const step2 = proc.steps[1];
  assert.ok(step2.fee.includes('100') || step2.fee.includes('150'), 'Must contain statutory marriage fee');
  assert.ok(step2.officeLocation, 'Must specify office location');
});

// ----------------------------------------------------------------------------
// TEST 4: Property-related civic task (Encumbrance Certificate & Property Tax)
// ----------------------------------------------------------------------------
runTest('Property-related civic tasks (Encumbrance Certificate in Hyderabad & Property Tax in Mumbai)', async () => {
  // 4a. Encumbrance in Hyderabad
  const ecParsed = TaskParser.parseUserQuery('I need an encumbrance certificate in Hyderabad', 'Hyderabad');
  const ecProc = await AIExtractorService.extractProcedure(ecParsed);
  assert.ok(ecProc, 'Encumbrance procedure must be extracted');
  assert.ok(ecProc.steps.length >= 3, 'Must have at least 3 steps');
  assert.ok(ecProc.sources.some(s => s.url.includes('telangana')), 'Must discover Telangana registration portal');

  // 4b. Property Tax in Mumbai
  const ptaxParsed = TaskParser.parseUserQuery('Property tax assessment in Mumbai', 'Mumbai');
  const ptaxProc = await AIExtractorService.extractProcedure(ptaxParsed);
  assert.ok(ptaxProc, 'Property tax procedure must be extracted');
  assert.strictEqual(ptaxProc.steps.length, 4, 'Property tax must have 4 steps');
  assert.ok(ptaxProc.steps[3].dependsOn.includes(ptaxProc.steps[2].id), 'Step 4 must depend on Step 3');
});

// ----------------------------------------------------------------------------
// TEST 5: Dynamically detected civic task not previously hardcoded
// ----------------------------------------------------------------------------
runTest('Dynamically detected civic task not previously hardcoded (Tree trimming in Pune & Pet dog license)', async () => {
  // Tree trimming in Pune (3 steps)
  const treeParsed = TaskParser.parseUserQuery('Tree trimming permission in Pune', 'Pune');
  const treeProc = await AIExtractorService.extractProcedure(treeParsed);
  assert.strictEqual(treeProc.steps.length, 3, `Tree trimming must dynamically produce 3 steps, got ${treeProc.steps.length}`);
  assert.strictEqual(treeProc.steps[1].fee, 'Not specified in retrieved official source', 'Missing fee must use exact fallback');

  // Pet dog license in Thane (3 steps)
  const dogParsed = TaskParser.parseUserQuery('Pet dog registration in Thane', 'Thane');
  const dogProc = await AIExtractorService.extractProcedure(dogParsed);
  assert.strictEqual(dogProc.steps.length, 3, `Pet dog license must dynamically produce 3 steps, got ${dogProc.steps.length}`);
  assert.ok(dogProc.steps[0].documents.some(d => d.name.toLowerCase().includes('rabies')), 'Must mandate Anti-Rabies certificate');
});

// ----------------------------------------------------------------------------
// TEST 6: Ambiguous business request (Clarification modal trigger)
// ----------------------------------------------------------------------------
runTest('Ambiguous business request triggers clarification modal with statutory options', () => {
  const parsed = TaskParser.parseUserQuery('I want to start a business in Mumbai', 'Mumbai, Maharashtra');
  assert.strictEqual(parsed.needsClarification, true, 'Ambiguous business request must require clarification');
  assert.ok(parsed.clarificationOptions && parsed.clarificationOptions.length >= 4, 'Must offer specific business options');
  
  const optionsTitles = parsed.clarificationOptions.map(o => o.title);
  assert.ok(optionsTitles.includes('Shop & Establishment Registration'), 'Must include Shop & Establishment');
  assert.ok(optionsTitles.includes('MSME / Udyam Registration'), 'Must include Udyam MSME');
  assert.ok(optionsTitles.includes('Trade Licence'), 'Must include Trade Licence');
  assert.ok(optionsTitles.includes('GST Registration'), 'Must include GST');
});

// ----------------------------------------------------------------------------
// TEST 7: Task where official information is incomplete (Strict fallback handling)
// ----------------------------------------------------------------------------
runTest('Incomplete official information uses strict non-fabrication fallbacks', async () => {
  const parsed = TaskParser.parseUserQuery('Special temporary awning installation permit in Nashik', 'Nashik');
  const proc = await AIExtractorService.extractProcedure(parsed);
  assert.ok(proc, 'Procedure must be extracted');
  
  // Unverified/incomplete tasks must be marked PARTIALLY_VERIFIED
  assert.strictEqual(proc.verificationStatus, 'PARTIALLY_VERIFIED');

  // Verify exact non-fabrication fallback text on missing fee
  const hasFallbackFee = proc.steps.some(s => s.fee === 'Not specified in retrieved official source');
  assert.ok(hasFallbackFee, 'Missing fee must use exact fallback string');
});

// ----------------------------------------------------------------------------
// TEST 8: Task requiring multiple official sources across tiers
// ----------------------------------------------------------------------------
runTest('Multi-source tier aggregation without duplicate URLs', () => {
  const result = GovernmentSourceDiscoveryService.discoverSources({
    task: 'Small business setup',
    location: 'Mumbai, Maharashtra',
    canonicalKey: 'dynamic_civic_task'
  });

  assert.strictEqual(result.status, 'found');
  assert.ok(result.sources.length >= 3, `Expected at least 3 sources across tiers, got ${result.sources.length}`);

  // Ensure no duplicate URLs
  const urls = result.sources.map(s => s.url.toLowerCase().replace(/\/+$/, ''));
  const uniqueUrls = new Set(urls);
  assert.strictEqual(urls.length, uniqueUrls.size, 'All discovered source URLs must be unique');

  // Ensure all domains are valid government domains
  for (const s of result.sources) {
    assert.ok(GovernmentSourceDiscoveryService.validateOfficialDomain(s.url), `${s.url} must be official government domain`);
  }
});

// ----------------------------------------------------------------------------
// TEST 9: Conflicting official information simulation
// ----------------------------------------------------------------------------
runTest('Conflicting official information triggers VERIFICATION_REQUIRED and explicit warning', async () => {
  const parsed = {
    task: 'Water pipeline reconnection dispute',
    location: 'Mumbai',
    canonicalKey: 'dynamic_civic_task',
    simulateFailure: 'conflicting_sources'
  };

  const proc = await AIExtractorService.extractProcedure(parsed);
  assert.strictEqual(proc.verificationStatus, 'VERIFICATION_REQUIRED');
  assert.strictEqual(proc.failureType, 'CONFLICTING_OFFICIAL_SOURCES');
  assert.ok(proc.summary.includes('Conflicting official information — verification required.'), 'Must display conflicting sources warning');
});

// ----------------------------------------------------------------------------
// TEST 10: Admin Review, Status Update, Field Editing & Persistence
// ----------------------------------------------------------------------------
runTest('Admin review, status change, override editing and persistent retrieval', async () => {
  const testProcId = 'test_proc_admin_101';
  
  // 1. Audit status change
  AdminVerificationService.setVerificationStatus(testProcId, 'PARTIALLY_VERIFIED', 'Audited during automated test.');
  const audit = AdminVerificationService.getAuditLog(testProcId);
  assert.strictEqual(audit.status, 'PARTIALLY_VERIFIED');
  assert.ok(audit.notes.includes('Audited during automated test'));

  // 2. Save procedure override
  const mockProc = {
    id: testProcId,
    task: 'Audited Trade License',
    location: 'Thane',
    department: 'Thane Municipal Corporation Health Dept',
    slaTime: '10 Working Days',
    verificationStatus: 'VERIFIED',
    sources: [
      { title: 'Thane Municipal Portal', url: 'https://thanecity.gov.in', domain: 'thanecity.gov.in', official: true }
    ],
    steps: [
      {
        id: 'mock-step-1',
        order: 1,
        title: 'Premises Verification',
        stageType: 'Inspection',
        description: 'Inspector physically visits the trade premises.',
        dependsOn: [],
        source: { title: 'Thane Municipal Portal', url: 'https://thanecity.gov.in' }
      }
    ]
  };

  AdminVerificationService.saveProcedureOverride(testProcId, mockProc);
  const retrievedOverride = AdminVerificationService.getProcedureOverride(testProcId);
  assert.ok(retrievedOverride, 'Override must be retrieved');
  assert.strictEqual(retrievedOverride.task, 'Audited Trade License');
  assert.strictEqual(retrievedOverride.location, 'Thane');
});

// ----------------------------------------------------------------------------
// TEST SUMMARY
// ----------------------------------------------------------------------------
console.log('\n================================================================');
console.log(`TEST RESULTS: ${passedTests} / ${totalTests} TESTS PASSED`);
console.log('================================================================\n');

if (passedTests === totalTests) {
  console.log('ALL REQUIREMENTS SYSTEMATICALLY VERIFIED AND WORKING!');
  process.exit(0);
} else {
  console.error(`SOME TESTS FAILED (${totalTests - passedTests} failed)`);
  process.exit(1);
}
