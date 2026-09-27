import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';

console.log('====================================================');
console.log('TESTING DYNAMIC GOVERNMENT SERVICE DISCOVERY PIPELINE');
console.log('====================================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passedTests++;
  } else {
    console.error(`  [FAIL] ${message}`);
  }
}

async function runTests() {
  // ----------------------------------------------------
  // TEST 1: Passport Application in Mumbai
  // ----------------------------------------------------
  console.log('--- TEST 1: "I want to apply for a passport in Mumbai" ---');
  const q1 = "I want to apply for a passport in Mumbai";
  const parsed1 = TaskParser.parseUserQuery(q1);
  assert(parsed1.confidence >= 0.85, `Recognized as genuine civic intent (confidence=${parsed1.confidence})`);
  assert(parsed1.task.toLowerCase().includes('passport'), `Task parsed as passport: "${parsed1.task}"`);
  assert(parsed1.location.includes('Mumbai'), `Location context preserved: "${parsed1.location}"`);
  assert(!parsed1.needsClarification, 'No clarification needed for unambiguous query');

  const proc1 = await AIExtractorService.extractProcedure(parsed1);
  assert(proc1.sources && proc1.sources.length > 0, `Discovered ${proc1.sources.length} official sources`);
  assert(proc1.sources.some(s => s.url.includes('passportindia.gov.in')), 'Discovered MEA / Passport Seva source (passportindia.gov.in)');
  assert(!proc1.department.toLowerCase().includes('municipal corporation'), `Responsible authority is central/MEA not municipal: "${proc1.department}"`);
  assert(proc1.steps && proc1.steps.length >= 3, `Generated ${proc1.steps.length} source-grounded steps`);
  assert(proc1.steps.every(s => s.source && s.source.url), 'Every step is grounded in an official source URL');
  console.log(`  Summary: ${proc1.summary.slice(0, 100)}...`);
  console.log(`  Primary Source: ${proc1.officialSourceUrl} (${proc1.sourceName})\n`);

  // ----------------------------------------------------
  // TEST 2: Aadhaar Address Update in Mumbai
  // ----------------------------------------------------
  console.log('--- TEST 2: "I want to update my Aadhaar address in Mumbai" ---');
  const q2 = "I want to update my Aadhaar address in Mumbai";
  const parsed2 = TaskParser.parseUserQuery(q2);
  assert(parsed2.confidence >= 0.85, `Recognized as genuine civic intent (confidence=${parsed2.confidence})`);
  assert(parsed2.task.toLowerCase().includes('aadhaar'), `Task parsed as Aadhaar: "${parsed2.task}"`);
  assert(parsed2.location.includes('Mumbai'), `Location context preserved: "${parsed2.location}"`);

  const proc2 = await AIExtractorService.extractProcedure(parsed2);
  assert(proc2.sources.some(s => s.url.includes('uidai.gov.in')), 'Discovered UIDAI official source (uidai.gov.in)');
  assert(proc2.department.toLowerCase().includes('unique identification authority') || proc2.department.toLowerCase().includes('uidai'), `Responsible authority is UIDAI: "${proc2.department}"`);
  assert(proc2.steps && proc2.steps.length >= 3, `Generated ${proc2.steps.length} source-grounded steps`);
  assert(proc2.steps.every(s => s.source && s.source.url), 'Every step is grounded in an official source URL');
  console.log(`  Summary: ${proc2.summary.slice(0, 100)}...`);
  console.log(`  Primary Source: ${proc2.officialSourceUrl} (${proc2.sourceName})\n`);

  // ----------------------------------------------------
  // TEST 3: PAN Card Application in Mumbai
  // ----------------------------------------------------
  console.log('--- TEST 3: "I want to apply for a PAN card in Mumbai" ---');
  const q3 = "I want to apply for a PAN card in Mumbai";
  const parsed3 = TaskParser.parseUserQuery(q3);
  assert(parsed3.confidence >= 0.85, `Recognized as genuine civic intent (confidence=${parsed3.confidence})`);
  assert(parsed3.task.toLowerCase().includes('pan'), `Task parsed as PAN: "${parsed3.task}"`);
  assert(parsed3.location.includes('Mumbai'), `Location context preserved: "${parsed3.location}"`);

  const proc3 = await AIExtractorService.extractProcedure(parsed3);
  assert(proc3.sources.some(s => s.url.includes('incometax.gov.in') || s.url.includes('protean-tinpan.com') || s.url.includes('utiitsl.com')), 'Discovered Income Tax / Protean official source');
  assert(proc3.department.toLowerCase().includes('income tax'), `Responsible authority is Income Tax Department: "${proc3.department}"`);
  assert(proc3.steps && proc3.steps.length >= 3, `Generated ${proc3.steps.length} source-grounded steps`);
  console.log(`  Summary: ${proc3.summary.slice(0, 100)}...`);
  console.log(`  Primary Source: ${proc3.officialSourceUrl} (${proc3.sourceName})\n`);

  // ----------------------------------------------------
  // TEST 4: Driving Licence in Mumbai (Preserved Predefined/Sarathi)
  // ----------------------------------------------------
  console.log('--- TEST 4: "I want to apply for a driving licence in Mumbai" ---');
  const q4 = "I want to apply for a driving licence in Mumbai";
  const parsed4 = TaskParser.parseUserQuery(q4);
  assert(parsed4.canonicalKey === 'driving_license', `Recognized driving_license canonicalKey: "${parsed4.canonicalKey}"`);
  const proc4 = await AIExtractorService.extractProcedure(parsed4);
  assert(proc4.steps && proc4.steps.length > 0, `Driving Licence procedure generated with ${proc4.steps.length} steps`);
  assert(proc4.sources.some(s => s.url.includes('parivahan.gov.in')), 'Driving licence uses official Parivahan source');
  console.log(`  Primary Source: ${proc4.officialSourceUrl} (${proc4.sourceName})\n`);

  // ----------------------------------------------------
  // TEST 5: Unknown/Dynamic Legitimate Civic Service (Voter ID in Pune)
  // ----------------------------------------------------
  console.log('--- TEST 5: "I want to register for a Voter ID card in Pune" ---');
  const q5 = "I want to register for a Voter ID card in Pune";
  const parsed5 = TaskParser.parseUserQuery(q5);
  assert(parsed5.confidence >= 0.85, `Recognized as genuine civic intent (confidence=${parsed5.confidence})`);
  assert(parsed5.location.includes('Pune'), `Location preserved: "${parsed5.location}"`);

  const proc5 = await AIExtractorService.extractProcedure(parsed5);
  assert(proc5.sources.some(s => s.url.includes('voters.eci.gov.in') || s.url.includes('eci.gov.in')), 'Discovered ECI official source (voters.eci.gov.in)');
  assert(proc5.department.toLowerCase().includes('election commission'), `Responsible authority is Election Commission: "${proc5.department}"`);
  assert(proc5.steps && proc5.steps.length >= 3, `Generated ${proc5.steps.length} source-grounded steps`);
  console.log(`  Primary Source: ${proc5.officialSourceUrl} (${proc5.sourceName})\n`);

  // ----------------------------------------------------
  // TEST 6: Non-Civic Query
  // ----------------------------------------------------
  console.log('--- TEST 6: "What is the weather today?" (Non-Civic) ---');
  const q6 = "What is the weather today?";
  const parsed6 = TaskParser.parseUserQuery(q6);
  assert(parsed6.confidence === 0.0, `Confidence is 0.0 for non-civic query (got ${parsed6.confidence})`);
  assert(parsed6.needsClarification === true, 'Needs clarification for non-civic query');
  assert(parsed6.clarificationType === 'civic_intent_missing', `Clarification type is civic_intent_missing (got ${parsed6.clarificationType})`);
  assert(!parsed6.task, 'No civic task extracted');
  console.log('  Correctly blocked non-civic query from generating a roadmap.\n');

  // ----------------------------------------------------
  // SUMMARY
  // ----------------------------------------------------
  console.log('====================================================');
  console.log(`TEST RESULTS: ${passedTests} / ${totalTests} PASSED`);
  console.log('====================================================');

  if (passedTests === totalTests) {
    console.log('ALL DYNAMIC SERVICE DISCOVERY TESTS PASSED SUCCESSFULLY!');
  } else {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
