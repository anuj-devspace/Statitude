import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';
import { DatabaseProgressService } from './services/progressService.js';

console.log('================================================================');
console.log('🧪 RUNNING CIVICPATH PHASE 7 SOURCE EVIDENCE VIEW TESTS');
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
  // TEST 1: Verified Dynamic Civic Task - Evidence & Source Grounding
  // -------------------------------------------------------------
  console.log('\n--- Test 1: Verified dynamic civic task (Ration Card in Pune) ---');
  const parsed1 = TaskParser.parseUserQuery('I want to transfer my ration card to Pune', 'Pune');
  const proc1 = await AIExtractorService.extractProcedure(parsed1);

  assert(
    proc1 && proc1.steps.length > 0,
    'Test 1.1: Procedure extracted with dynamic steps'
  );
  assert(
    proc1.verificationStatus === 'VERIFIED',
    'Test 1.2: Procedure verification status is VERIFIED'
  );

  // Check every step has supporting evidence and connected official source
  proc1.steps.forEach((step, idx) => {
    assert(
      step.evidence && step.evidence.length > 20,
      `Test 1.3.${idx + 1}: Step ${step.order} ("${step.title}") has official statutory evidence`,
      `Evidence: "${step.evidence}"`
    );
    assert(
      step.source && GovernmentSourceDiscoveryService.validateOfficialDomain(step.source.url),
      `Test 1.4.${idx + 1}: Step ${step.order} links to verified official government domain (${step.source?.domain || step.source?.url})`
    );
  });

  // -------------------------------------------------------------
  // TEST 2: Partially Verified Task - Clear Missing Info Indication
  // -------------------------------------------------------------
  console.log('\n--- Test 2: Partially verified task (Tree Trimming in Mumbai) ---');
  const parsed2 = TaskParser.parseUserQuery('Permission for tree trimming in Mumbai', 'Mumbai');
  const proc2 = await AIExtractorService.extractProcedure(parsed2);

  assert(
    proc2 && proc2.steps.length > 0,
    'Test 2.1: Procedure extracted with valid steps'
  );

  const stepWithMissingFee = proc2.steps.find(s => s.fee && s.fee.includes('Not specified'));
  assert(
    stepWithMissingFee !== undefined,
    'Test 2.2: Missing fee explicitly shows "Not specified in the retrieved official source."'
  );
  assert(
    stepWithMissingFee && stepWithMissingFee.evidence && stepWithMissingFee.evidence.length > 0,
    'Test 2.3: Supported evidence is preserved even when fee is not specified in source'
  );

  // -------------------------------------------------------------
  // TEST 3: Verification-Required Task / Unverified Handling
  // -------------------------------------------------------------
  console.log('\n--- Test 3: Verification-Required task (Unobtainable Permit) ---');
  const parsed3 = {
    task: 'Exotic Unofficial Trade Permit',
    location: 'Thane',
    canonicalKey: 'dynamic_civic_task',
    rawQuery: 'Exotic Unofficial Trade Permit in Thane',
    simulateFailure: 'no_sources'
  };
  const proc3 = await AIExtractorService.extractProcedure(parsed3);

  assert(
    proc3.verificationStatus === 'VERIFICATION_REQUIRED',
    'Test 3.1: Verification status is VERIFICATION_REQUIRED'
  );
  assert(
    proc3.steps.length === 0,
    'Test 3.2: Does NOT generate unsupported or fabricated steps'
  );
  assert(
    proc3.sources.length > 0 && proc3.sources[0].url.includes('services.india.gov.in'),
    'Test 3.3: Provides official gateway portal for manual citizen verification'
  );

  // -------------------------------------------------------------
  // TEST 4: Existing Predefined CivicPath Task - Grounding & Progress
  // -------------------------------------------------------------
  console.log('\n--- Test 4: Predefined procedure (Shop & Establishment Intimation in Mumbai) ---');
  const parsed4 = TaskParser.parseUserQuery('Shop & Establishment Intimation Notice in Mumbai', 'Mumbai, Maharashtra');
  const proc4 = await AIExtractorService.extractProcedure(parsed4);

  assert(
    proc4.canonicalKey === 'business_gumasta_intimation',
    'Test 4.1: Predefined task canonical key matches business_gumasta_intimation'
  );
  assert(
    proc4.verificationStatus === 'VERIFIED',
    'Test 4.2: Predefined procedure has VERIFIED status'
  );

  proc4.steps.forEach((step, idx) => {
    assert(
      step.evidence && step.evidence.length > 10,
      `Test 4.3.${idx + 1}: Predefined Step ${step.order} has grounded statutory evidence citation`
    );
    assert(
      step.source && step.source.url && step.source.url.startsWith('http'),
      `Test 4.4.${idx + 1}: Predefined Step ${step.order} has authentic portal URL`
    );
  });

  // Verify sequential progress tracking integration
  const initialProg = DatabaseProgressService.getProgress(proc4.id);
  const updatedProg = DatabaseProgressService.toggleStepComplete(proc4, proc4.steps[0].id);
  assert(
    updatedProg.completedSteps.includes(proc4.steps[0].id),
    'Test 4.5: Step 1 successfully toggles completed state in progress database'
  );

  // -------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------
  console.log('\n================================================================');
  console.log(`🏁 TEST RESULTS: ${passedTests}/${totalTests} PASSED`);
  console.log('================================================================\n');

  if (passedTests === totalTests) {
    console.log('🎉 ALL PHASE 7 TESTS PASSED SUCCESSFULLY!');
  } else {
    console.error('⚠️ SOME TESTS FAILED. CHECK LOGS ABOVE.');
    process.exit(1);
  }
}

runTests();
