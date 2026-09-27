import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';

console.log('=== TEST SUITE: LOCATION CONFLICT HANDLING (REACT VERSION) ===\n');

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

async function runTests() {
  // TEST A: Query mentions Mumbai, but selected city is Pune
  console.log('--- TEST A: Query "I need ration card in Mumbai", Selected: "Pune, Maharashtra" ---');
  const qA = "I need ration card in Mumbai";
  const pA = TaskParser.parseUserQuery(qA, "Pune, Maharashtra");
  assert(pA.hasLocationConflict === true, 'Location conflict flag is true');
  assert(pA.needsClarification === true, 'Needs clarification is true');
  assert(pA.clarificationType === 'location_conflict', `Clarification type is location_conflict (got "${pA.clarificationType}")`);
  assert(pA.detectedLocationClean === 'Mumbai', `Detected location clean is Mumbai (got "${pA.detectedLocationClean}")`);
  assert(pA.selectedLocationClean === 'Pune', `Selected location clean is Pune (got "${pA.selectedLocationClean}")`);
  assert(pA.clarificationTitle === 'We found two different locations. Which location do you want to use?', `Title matches requirement`);
  assert(pA.serviceOptions.length === 2, `Provides 2 choices (got ${pA.serviceOptions.length})`);
  assert(pA.serviceOptions[0].title === 'Use Mumbai', `Option 1 is "Use Mumbai"`);
  assert(pA.serviceOptions[1].title === 'Use Pune', `Option 2 is "Use Pune"`);

  // Verify choosing Mumbai
  const resolvedMumbai = {
    ...pA,
    location: pA.detectedLocation,
    isMissingLocation: false,
    hasLocationConflict: false,
    needsClarification: false,
    clarificationType: null
  };
  const procMumbai = await AIExtractorService.extractProcedure(resolvedMumbai);
  assert(/mumbai/i.test(procMumbai.location), `Choosing Mumbai produces roadmap for Mumbai (got "${procMumbai.location}")`);

  // Verify choosing Pune
  const resolvedPune = {
    ...pA,
    location: pA.selectedLocation,
    isMissingLocation: false,
    hasLocationConflict: false,
    needsClarification: false,
    clarificationType: null
  };
  const procPune = await AIExtractorService.extractProcedure(resolvedPune);
  assert(/pune/i.test(procPune.location), `Choosing Pune produces roadmap for Pune (got "${procPune.location}")`);

  // TEST B: Query mentions Mumbai, and selected city is Mumbai
  console.log('\n--- TEST B: Query "I need ration card in Mumbai", Selected: "Mumbai, Maharashtra" ---');
  const qB = "I need ration card in Mumbai";
  const pB = TaskParser.parseUserQuery(qB, "Mumbai, Maharashtra");
  assert(pB.hasLocationConflict === false, 'No location conflict detected');
  assert(pB.needsClarification === false, 'Proceeds without asking clarification');
  assert(/mumbai/i.test(pB.location), `Location is Mumbai (got "${pB.location}")`);

  // TEST C: Query has no location, selected city is Pune
  console.log('\n--- TEST C: Query "I need ration card", Selected: "Pune, Maharashtra" ---');
  const qC = "I need ration card";
  const pC = TaskParser.parseUserQuery(qC, "Pune, Maharashtra");
  assert(pC.hasLocationConflict === false, 'No location conflict');
  assert(pC.needsClarification === false, 'Proceeds normally without asking');
  assert(/pune/i.test(pC.location), `Uses selected Pune location (got "${pC.location}")`);

  // TEST D: Query mentions Mumbai, selected city is Mumbai (short form / matching)
  console.log('\n--- TEST D: Query "I need ration card in Mumbai", Selected: "Mumbai" ---');
  const qD = "I need ration card in Mumbai";
  const pD = TaskParser.parseUserQuery(qD, "Mumbai");
  assert(pD.hasLocationConflict === false, 'No conflict when locations match');
  assert(pD.needsClarification === false, 'Does not ask unnecessarily');

  // TEST E: Query mentions Hyderabad, selected is Auto-detect from query
  console.log('\n--- TEST E: Query "I need an encumbrance certificate in Hyderabad", Selected: "Auto-detect from query" ---');
  const qE = "I need an encumbrance certificate in Hyderabad";
  const pE = TaskParser.parseUserQuery(qE, "Auto-detect from query");
  assert(pE.hasLocationConflict === false, 'Auto-detect from query produces no conflict');
  assert(pE.needsClarification === false, 'Proceeds directly');
  assert(/hyderabad|telangana/i.test(pE.location), `Location is Hyderabad (got "${pE.location}")`);

  // TEST F: Query mentions Delhi, selected city is Bengaluru
  console.log('\n--- TEST F: Query "I want to register a marriage in Delhi", Selected: "Bengaluru, Karnataka" ---');
  const qF = "I want to register a marriage in Delhi";
  const pF = TaskParser.parseUserQuery(qF, "Bengaluru, Karnataka");
  assert(pF.hasLocationConflict === true, 'Conflict between Delhi and Bengaluru detected');
  assert(pF.needsClarification === true, 'Asks for clarification');
  assert(pF.clarificationType === 'location_conflict', 'Type is location_conflict');
  assert(pF.serviceOptions[0].title === 'Use Delhi', 'Option 1 is Use Delhi');
  assert(pF.serviceOptions[1].title === 'Use Bengaluru', 'Option 2 is Use Bengaluru');

  console.log(`\n========================================`);
  console.log(`LOCATION CONFLICT TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
