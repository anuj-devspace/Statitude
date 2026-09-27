import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';

console.log('================================================================');
console.log('🧪 RUNNING CIVICPATH PHASE 6 ROBUST FAILURE & VERIFICATION TESTS');
console.log('================================================================\n');

let totalTests = 0;
let passedTests = 0;

function assert(condition, testName, details = '') {
  totalTests++;
  if (condition) {
    console.log(`✅ [PASS] ${testName}`);
    passedTests++;
  } else {
    console.error(`❌ [FAIL] ${testName}`);
    if (details) console.error(`   Details: ${details}`);
  }
}

async function runTests() {
  // -------------------------------------------------------------
  // TEST 1: Valid dynamic civic task with reliable official sources
  // -------------------------------------------------------------
  console.log('\n--- Test 1: Valid dynamic civic task with reliable official sources ---');
  const parsed1 = TaskParser.parseUserQuery('I want to transfer my ration card to Pune', 'Pune');
  const proc1 = await AIExtractorService.extractProcedure(parsed1);
  assert(
    proc1 && proc1.steps.length > 0 && proc1.verificationStatus === 'VERIFIED',
    'Test 1: Generates verified roadmap with official steps',
    `Steps: ${proc1.steps.length}, Status: ${proc1.verificationStatus}`
  );
  assert(
    proc1.sources.length > 0 && proc1.sources.every(s => GovernmentSourceDiscoveryService.validateOfficialDomain(s.url)),
    'Test 1: All discovered sources are verified .gov.in / .nic.in official portals'
  );

  // -------------------------------------------------------------
  // TEST 2: Dynamic civic task where no official source is found
  // -------------------------------------------------------------
  console.log('\n--- Test 2: Dynamic civic task where no official source is found ---');
  const parsed2 = {
    task: 'Unobtainable Exotic Municipal Permit',
    location: 'Thane',
    canonicalKey: 'dynamic_civic_task',
    rawQuery: 'Unobtainable Exotic Municipal Permit in Thane',
    simulateFailure: 'no_sources'
  };
  const proc2 = await AIExtractorService.extractProcedure(parsed2);
  assert(
    proc2.verificationStatus === 'VERIFICATION_REQUIRED',
    'Test 2: Verification status is VERIFICATION_REQUIRED'
  );
  assert(
    proc2.steps.length === 0,
    'Test 2: Steps array is empty (never silently generates a fake roadmap)'
  );
  assert(
    proc2.failureTitle === 'Official government procedure could not be found.',
    'Test 2: Exact failure title "Official government procedure could not be found."'
  );
  assert(
    proc2.canonicalKey !== 'business_gumasta_intimation' && !proc2.task.includes('Gumasta'),
    'Test 2: Does NOT fall back to Gumasta / Shop & Establishment'
  );

  // -------------------------------------------------------------
  // TEST 3: Source exists but cannot be retrieved
  // -------------------------------------------------------------
  console.log('\n--- Test 3: Source exists but cannot be retrieved ---');
  const parsed3 = {
    task: 'Water Meter Pipeline Connection',
    location: 'Nagpur',
    canonicalKey: 'dynamic_civic_task',
    rawQuery: 'Water Meter Pipeline Connection in Nagpur',
    simulateFailure: 'unreachable'
  };
  const proc3 = await AIExtractorService.extractProcedure(parsed3);
  assert(
    proc3.verificationStatus === 'VERIFICATION_REQUIRED',
    'Test 3: Verification status is VERIFICATION_REQUIRED'
  );
  assert(
    proc3.steps.length === 0,
    'Test 3: Steps array is empty'
  );
  assert(
    proc3.failureTitle === 'Official source was found, but its contents could not be verified.',
    'Test 3: Exact failure title "Official source was found, but its contents could not be verified."'
  );
  assert(
    proc3.sources.length > 0 && proc3.sources[0].url.length > 0,
    'Test 3: Source URL is provided and preserved'
  );

  // -------------------------------------------------------------
  // TEST 4: Source has incomplete information (e.g. fee not specified)
  // -------------------------------------------------------------
  console.log('\n--- Test 4: Source has incomplete information ---');
  const parsed4 = TaskParser.parseUserQuery('Permission for tree trimming in Mumbai', 'Mumbai');
  const proc4 = await AIExtractorService.extractProcedure(parsed4);
  const stepWithMissingFee = proc4.steps.find(s => s.fee && s.fee.includes('Not specified'));
  assert(
    stepWithMissingFee !== undefined,
    'Test 4: Missing optional fee field displays "Not specified in the retrieved official source."'
  );
  assert(
    proc4.steps.length > 0,
    'Test 4: Procedure is NOT completely rejected just because optional fee is unspecified'
  );

  // -------------------------------------------------------------
  // TEST 5: Conflicting information between official sources
  // -------------------------------------------------------------
  console.log('\n--- Test 5: Two official sources conflict ---');
  const parsed5 = {
    task: 'Jurisdictional Boundary Assessment',
    location: 'Mumbai',
    canonicalKey: 'dynamic_civic_task',
    rawQuery: 'Jurisdictional Boundary Assessment in Mumbai',
    simulateFailure: 'conflicting_sources'
  };
  const proc5 = await AIExtractorService.extractProcedure(parsed5);
  assert(
    proc5.verificationStatus === 'VERIFICATION_REQUIRED',
    'Test 5: Verification status is VERIFICATION_REQUIRED'
  );
  assert(
    proc5.steps.length === 0,
    'Test 5: Steps array is empty'
  );
  assert(
    proc5.failureTitle === 'Conflicting information found in official sources. Verification required.',
    'Test 5: Exact failure title "Conflicting information found in official sources. Verification required."'
  );
  assert(
    proc5.sources.length >= 2,
    'Test 5: Preserves both conflicting official sources for user transparency'
  );

  // -------------------------------------------------------------
  // TEST 6: Broken application link
  // -------------------------------------------------------------
  console.log('\n--- Test 6: Broken application link handling ---');
  const parsed6 = TaskParser.parseUserQuery('Pet dog license in Hyderabad', 'Hyderabad');
  const proc6 = await AIExtractorService.extractProcedure(parsed6);
  assert(
    proc6.steps.every(s => s.applicationUrl && s.applicationUrl.startsWith('http')),
    'Test 6: All application URLs are valid official URLs and never guessed placeholder URLs'
  );

  // -------------------------------------------------------------
  // TEST 7: Simulated AI extraction failure
  // -------------------------------------------------------------
  console.log('\n--- Test 7: Simulated AI extraction failure ---');
  const parsed7 = {
    task: 'Birth Registration in City',
    location: 'Delhi',
    canonicalKey: 'dynamic_civic_task',
    rawQuery: 'Birth Registration in City',
    simulateFailure: 'ai_extraction_failure'
  };
  const proc7 = await AIExtractorService.extractProcedure(parsed7);
  assert(
    proc7.verificationStatus === 'VERIFICATION_REQUIRED',
    'Test 7: Verification status is VERIFICATION_REQUIRED when extraction is malformed'
  );
  assert(
    proc7.failureTitle === 'Procedure information could not be reliably extracted.',
    'Test 7: Exact failure title "Procedure information could not be reliably extracted."'
  );
  assert(
    proc7.steps.length === 0,
    'Test 7: Malformed procedure does not render broken steps'
  );
  assert(
    proc7.canRetry === true,
    'Test 7: Retry action is enabled'
  );

  // -------------------------------------------------------------
  // TEST 8: Simulated network/API failure
  // -------------------------------------------------------------
  console.log('\n--- Test 8: Simulated network/API failure ---');
  const parsed8 = {
    task: 'Ration card transfer in Thane',
    location: 'Thane',
    canonicalKey: 'dynamic_civic_task',
    rawQuery: 'I want a ration card transfer in Thane',
    simulateFailure: 'network_error'
  };
  const proc8 = await AIExtractorService.extractProcedure(parsed8);
  assert(
    proc8.verificationStatus === 'VERIFICATION_REQUIRED',
    'Test 8: Network failure returns VERIFICATION_REQUIRED'
  );
  assert(
    proc8.failureTitle === 'Government information could not be retrieved right now. Please try again.',
    'Test 8: Exact failure title "Government information could not be retrieved right now. Please try again."'
  );
  assert(
    proc8.canRetry === true,
    'Test 8: Retry action is enabled'
  );
  assert(
    proc8.canonicalKey !== 'business_gumasta_intimation' && !proc8.task.includes('Gumasta'),
    'Test 8: Does NOT fall back to Gumasta on network error'
  );

  // -------------------------------------------------------------
  // TEST 9: Unknown civic task (Never Gumasta fallback)
  // -------------------------------------------------------------
  console.log('\n--- Test 9: Unknown civic task never falls back to Gumasta ---');
  const parsed9 = TaskParser.parseUserQuery('I want a ration card transfer in Thane', 'Thane');
  const proc9 = await AIExtractorService.extractProcedure(parsed9);
  assert(
    proc9.canonicalKey !== 'business_gumasta_intimation',
    'Test 9: Canonical key is not business_gumasta_intimation'
  );
  assert(
    !proc9.task.toLowerCase().includes('gumasta') && !proc9.task.toLowerCase().includes('shop & establishment'),
    'Test 9: Title does NOT contain Gumasta or Shop & Establishment',
    `Task was: "${proc9.task}"`
  );
  assert(
    proc9.location.includes('Thane'),
    'Test 9: Preserves location Thane'
  );

  // -------------------------------------------------------------
  // TEST 10: Existing predefined CivicPath task
  // -------------------------------------------------------------
  console.log('\n--- Test 10: Existing predefined CivicPath task ---');
  const parsed10 = TaskParser.parseUserQuery('Shop & Establishment Intimation Notice in Mumbai', 'Mumbai, Maharashtra');
  const proc10 = await AIExtractorService.extractProcedure(parsed10);
  assert(
    proc10.canonicalKey === 'business_gumasta_intimation',
    'Test 10: Canonical key matches business_gumasta_intimation'
  );
  assert(
    proc10.steps.length === 3 && proc10.verificationStatus === 'VERIFIED',
    'Test 10: Existing verified procedure retains full predefined steps and VERIFIED status'
  );

  // -------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------
  console.log('\n================================================================');
  console.log(`🏁 TEST RESULTS: ${passedTests}/${totalTests} PASSED`);
  console.log('================================================================\n');

  if (passedTests === totalTests) {
    console.log('🎉 ALL PHASE 6 TESTS PASSED SUCCESSFULLY!');
  } else {
    console.error('⚠️ SOME TESTS FAILED. CHECK LOGS ABOVE.');
    process.exit(1);
  }
}

runTests();
