import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';

async function runPhase5Tests() {
  console.log('====================================================');
  console.log('CIVICPATH REACT - PHASE 5 SOURCE GROUNDING TEST SUITE');
  console.log('====================================================\n');

  let passedTests = 0;
  let totalTests = 0;

  function assert(condition, message) {
    totalTests++;
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passedTests++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
    }
  }

  // TEST 1: Ration card transfer — Pune
  console.log('TEST 1: Ration card transfer — Pune');
  const t1 = TaskParser.parseUserQuery('I want to transfer my ration card to Pune', null);
  assert(t1.location.includes('Pune'), `Location detected as Pune (got: ${t1.location})`);
  assert(t1.canonicalKey === 'dynamic_civic_task', 'Identified as dynamic civic task');

  const disc1 = GovernmentSourceDiscoveryService.discoverSources({
    task: t1.task,
    location: t1.location,
    serviceType: t1.serviceType,
    relevantDetails: t1.relevantDetails
  });
  assert(disc1.sources.length >= 3, `Discovered ${disc1.sources.length} official sources`);
  assert(disc1.sources.every(s => s.official && s.url.includes('.gov.in')), 'All discovered sources are verified .gov.in official portals');
  assert(disc1.sources.some(s => s.url.includes('rcms.mahafood.gov.in')), 'Includes RCMS Maharashtra');
  assert(disc1.sources.every(s => s.sourceType && s.evidenceStatus === 'VERIFIED'), 'All sources have sourceType and evidenceStatus');

  const proc1 = OfficialProcedureExtractorService.extractFromOfficialSources(disc1, t1);
  assert(proc1.verificationStatus === 'VERIFIED', `Verification status is VERIFIED (got: ${proc1.verificationStatus})`);
  assert(proc1.steps.length === 4, `Dynamic steps count is 4 (got: ${proc1.steps.length})`);
  assert(proc1.steps.every(st => st.source && st.source.url && st.evidence && st.evidence.length > 20), 'Every step has supporting official source and statutory evidence citation');
  assert(proc1.steps[0].fee.includes('₹0'), 'Fee accurately reflects statutory zero-fee online transfer');
  assert(!proc1.summary.toLowerCase().includes('gumasta'), 'Does NOT fall back to Gumasta or unrelated business registration');

  console.log('');

  // TEST 2: Ration card transfer — Thane
  console.log('TEST 2: Ration card transfer — Thane');
  const t2 = TaskParser.parseUserQuery('I need to transfer my ration card in Thane', null);
  assert(t2.location.includes('Thane'), `Location detected as Thane (got: ${t2.location})`);
  const proc2 = await AIExtractorService.extractProcedure(t2);
  assert(proc2.verificationStatus === 'VERIFIED', `Verification status is VERIFIED (got: ${proc2.verificationStatus})`);
  assert(proc2.location.includes('Thane'), `Procedure retains Thane location (got: ${proc2.location})`);
  assert(proc2.steps.length === 4, `Steps count is 4 (got: ${proc2.steps.length})`);
  assert(proc2.steps.every(st => st.evidence && st.source.official), 'All steps have verified statutory evidence and official source');

  console.log('');

  // TEST 3: Marriage registration — Delhi
  console.log('TEST 3: Marriage registration — Delhi');
  const t3 = TaskParser.parseUserQuery('I want to register a marriage in Delhi', null);
  assert(t3.location.includes('Delhi'), `Location detected as Delhi (got: ${t3.location})`);
  const proc3 = await AIExtractorService.extractProcedure(t3);
  assert(proc3.verificationStatus === 'VERIFIED', 'Verification status is VERIFIED');
  assert(proc3.sources.some(s => s.url.includes('edistrict.delhigovt.nic.in')), 'Includes e-District Delhi');
  assert(proc3.steps.length === 4, `Steps count is 4 (got: ${proc3.steps.length})`);
  assert(proc3.steps[1].fee.includes('₹100') || proc3.steps[1].fee.includes('Hindu Marriage Act'), `Fee accurately reflects statutory marriage fee (got: ${proc3.steps[1].fee})`);
  assert(proc3.steps.some(st => st.evidence.includes('Delhi (Compulsory Registration of Marriage) Order')), 'Step evidence cites Delhi Compulsory Marriage Order');

  console.log('');

  // TEST 4: Encumbrance Certificate — Hyderabad
  console.log('TEST 4: Encumbrance Certificate — Hyderabad');
  const t4 = TaskParser.parseUserQuery('How do I get an encumbrance certificate in Hyderabad?', null);
  assert(t4.location.includes('Hyderabad'), `Location detected as Hyderabad (got: ${t4.location})`);
  const proc4 = await AIExtractorService.extractProcedure(t4);
  assert(proc4.verificationStatus === 'VERIFIED', 'Verification status is VERIFIED');
  assert(proc4.sources.some(s => s.url.includes('registration.telangana.gov.in')), 'Includes Telangana Registration & Stamps');
  assert(proc4.steps.length === 4, `Steps count is 4 (got: ${proc4.steps.length})`);
  assert(proc4.steps[1].fee.includes('₹25') || proc4.steps[2].fee.includes('₹25'), 'Fee accurately reflects Telangana MeeSeva ₹25 + ₹35 rate');
  assert(proc4.steps.some(st => st.evidence.includes('Telangana') || st.evidence.includes('Registration Act')), 'Step evidence cites statutory registration rules');

  console.log('');

  // TEST 5: Caste certificate — Mumbai
  console.log('TEST 5: Caste certificate — Mumbai');
  const t5 = TaskParser.parseUserQuery('I need a caste certificate in Mumbai', null);
  assert(t5.location.includes('Mumbai'), `Location detected as Mumbai (got: ${t5.location})`);
  const proc5 = await AIExtractorService.extractProcedure(t5);
  assert(proc5.verificationStatus === 'VERIFIED', 'Verification status is VERIFIED');
  assert(proc5.sources.some(s => s.url.includes('aaplesarkar.mahaonline.gov.in')), 'Includes Aaple Sarkar');
  assert(proc5.steps.length === 4, `Steps count is 4 (got: ${proc5.steps.length})`);
  assert(proc5.steps[1].fee.includes('₹33.60'), `Fee accurately reflects Aaple Sarkar service charge (got: ${proc5.steps[1].fee})`);
  assert(proc5.steps.some(st => st.evidence.includes('Maharashtra Scheduled Castes') || st.evidence.includes('Caste Certificate Act')), 'Step evidence cites Maharashtra Caste Certificate Act 2000');

  console.log('');

  // TEST 6: Known existing CivicPath business procedure
  console.log('TEST 6: Known existing CivicPath business procedure');
  const t6 = TaskParser.parseUserQuery('Shop & Establishment Intimation Notice in Mumbai', null);
  assert(t6.canonicalKey === 'business_gumasta_intimation', 'Correctly identified predefined canonical key');
  assert(!t6.needsClarification, 'Unambiguous intimation query does not need clarification');
  const proc6 = await AIExtractorService.extractProcedure(t6);
  assert(!proc6.isDynamicProcedure, 'Marked as predefined procedure (isDynamicProcedure: false)');
  assert(proc6.verificationStatus === 'VERIFIED', 'Verification status is VERIFIED');
  assert(proc6.steps.length === 3, `Preserves 3 predefined steps (got: ${proc6.steps.length})`);
  assert(proc6.steps.every(st => st.evidence && st.source.official), 'Every predefined step has official source and statutory evidence');

  console.log('');

  // TEST 7: Ambiguous business request
  console.log('TEST 7: Ambiguous business request');
  const t7 = TaskParser.parseUserQuery('I want to start a business in Mumbai', null);
  assert(t7.needsClarification, 'Correctly flags need for clarification');
  assert(t7.clarificationType === 'service_selection', 'Clarification type is service_selection');
  assert(t7.serviceOptions && t7.serviceOptions.length >= 4, `Presents ${t7.serviceOptions.length} specific business service options`);

  console.log('');

  // TEST 8: Non-civic query
  console.log('TEST 8: Non-civic query');
  const t8 = TaskParser.parseUserQuery('how to bake a chocolate cake', null);
  assert(t8.needsClarification, 'Flags need for clarification');
  assert(t8.clarificationType === 'civic_intent_missing', 'Identifies civic_intent_missing');
  assert(t8.confidence === 0, 'Zero confidence for non-civic query');

  console.log('');

  // TEST 9: Dynamic step count variation (e.g. Tree Cutting - 3 steps)
  console.log('TEST 9: Dynamic step count variation (Tree Cutting Permission)');
  const t9 = TaskParser.parseUserQuery('Tree cutting permission in Pune', null);
  const proc9 = await AIExtractorService.extractProcedure(t9);
  assert(proc9.steps.length === 3, `Dynamic step count adapts to actual procedure: 3 steps (got: ${proc9.steps.length})`);
  assert(proc9.steps[1].fee === 'Not specified in the retrieved official source.', 'Shows "Not specified in the retrieved official source." instead of guessing unknown fee');

  console.log('');

  // TEST 10: Verification-required handling for unverified sources
  console.log('TEST 10: Verification-required handling for empty/unverified sources');
  const unverifiedProc = OfficialProcedureExtractorService.extractFromOfficialSources({
    task: 'Unknown Non-Catalog Task',
    location: 'Remote District',
    sources: [],
    status: 'verification_required'
  }, {
    task: 'Unknown Non-Catalog Task',
    location: 'Remote District'
  });
  assert(unverifiedProc.verificationStatus === 'VERIFICATION_REQUIRED', 'Status is VERIFICATION_REQUIRED');
  assert(unverifiedProc.steps.length === 0, 'Does NOT generate fake steps (steps: [])');
  assert(unverifiedProc.summary.includes('Official procedure could not be verified from the available government sources.'), 'Displays exact verification required statement');

  console.log('\n====================================================');
  console.log(`TEST SUMMARY: ${passedTests}/${totalTests} TESTS PASSED`);
  console.log('====================================================\n');

  if (passedTests === totalTests) {
    console.log('🎉 ALL PHASE 5 ACCURACY TESTS PASSED SUCCESSFULLY!');
  } else {
    process.exit(1);
  }
}

runPhase5Tests();
