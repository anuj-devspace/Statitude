import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { AIExtractorService } from './services/aiExtractorService.js';

console.log('=== TEST SUITE: GENERAL LOCATION DETECTION FOR ANY CITY (REACT ONLY) ===\n');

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
  // TEST A: Query: "I need ration card in Thane", Dropdown: "Pune, Maharashtra"
  console.log('--- TEST A: Query: "I need ration card in Thane", Dropdown: Pune ---');
  const pA = TaskParser.parseUserQuery("I need ration card in Thane", "Pune, Maharashtra");
  assert(pA.detectedLocationClean === 'Thane', `Detected city is Thane (got "${pA.detectedLocationClean}")`);
  assert(pA.selectedLocationClean === 'Pune', `Selected city is Pune (got "${pA.selectedLocationClean}")`);
  assert(pA.hasLocationConflict === true, 'Location conflict detected');
  assert(pA.needsClarification === true, 'Needs clarification');
  assert(pA.clarificationType === 'location_conflict', 'Clarification type is location_conflict');
  assert(pA.serviceOptions[0].title === 'Use Thane', 'Option 1 is "Use Thane"');
  assert(pA.serviceOptions[1].title === 'Use Pune', 'Option 2 is "Use Pune"');

  // TEST B: Query: "I need ration card in Nashik", Dropdown: "Mumbai, Maharashtra"
  console.log('\n--- TEST B: Query: "I need ration card in Nashik", Dropdown: Mumbai ---');
  const pB = TaskParser.parseUserQuery("I need ration card in Nashik", "Mumbai, Maharashtra");
  assert(pB.detectedLocationClean === 'Nashik', `Detected city is Nashik (got "${pB.detectedLocationClean}")`);
  assert(pB.selectedLocationClean === 'Mumbai', `Selected city is Mumbai (got "${pB.selectedLocationClean}")`);
  assert(pB.hasLocationConflict === true, 'Location conflict detected');
  assert(pB.needsClarification === true, 'Needs clarification');
  assert(pB.serviceOptions[0].title === 'Use Nashik', 'Option 1 is "Use Nashik"');
  assert(pB.serviceOptions[1].title === 'Use Mumbai', 'Option 2 is "Use Mumbai"');

  // TEST C: Query: "I need ration card in Mumbai", Dropdown: "Mumbai, Maharashtra"
  console.log('\n--- TEST C: Query: "I need ration card in Mumbai", Dropdown: Mumbai ---');
  const pC = TaskParser.parseUserQuery("I need ration card in Mumbai", "Mumbai, Maharashtra");
  assert(pC.detectedLocationClean === 'Mumbai', `Detected city is Mumbai (got "${pC.detectedLocationClean}")`);
  assert(pC.hasLocationConflict === false, 'No location conflict');
  assert(pC.needsClarification === false, 'Proceeds without asking');
  assert(/mumbai/i.test(pC.location), `Uses Mumbai (got "${pC.location}")`);

  // TEST D: Query: "I need ration card", Dropdown: "Pune, Maharashtra"
  console.log('\n--- TEST D: Query: "I need ration card", Dropdown: Pune ---');
  const pD = TaskParser.parseUserQuery("I need ration card", "Pune, Maharashtra");
  assert(pD.detectedLocationClean === null, 'No location in query');
  assert(pD.hasLocationConflict === false, 'No location conflict');
  assert(pD.needsClarification === false, 'Proceeds without asking');
  assert(/pune/i.test(pD.location), `Uses selected Pune location (got "${pD.location}")`);

  // TEST E: Query: "I need ration card in Hyderabad", Dropdown: "Delhi"
  console.log('\n--- TEST E: Query: "I need ration card in Hyderabad", Dropdown: Delhi ---');
  const pE = TaskParser.parseUserQuery("I need ration card in Hyderabad", "Delhi");
  assert(pE.detectedLocationClean === 'Hyderabad', `Detected city is Hyderabad (got "${pE.detectedLocationClean}")`);
  assert(pE.selectedLocationClean === 'Delhi', `Selected city is Delhi (got "${pE.selectedLocationClean}")`);
  assert(pE.hasLocationConflict === true, 'Location conflict detected');
  assert(pE.needsClarification === true, 'Needs clarification');
  assert(pE.serviceOptions[0].title === 'Use Hyderabad', 'Option 1 is "Use Hyderabad"');
  assert(pE.serviceOptions[1].title === 'Use Delhi', 'Option 2 is "Use Delhi"');

  // TEST F: Arbitrary never-hardcoded cities
  console.log('\n--- TEST F: Arbitrary un-hardcoded cities ---');
  const cities = ['Nagpur', 'Gorakhpur', 'Surat', 'Coimbatore', 'Solapur', 'Indore', 'Varanasi', 'Kochi', 'Patna'];
  for (const city of cities) {
    const p = TaskParser.parseUserQuery(`I need a water connection in ${city}`, 'Auto-detect from query');
    assert(p.detectedLocationClean === city, `Successfully detected unhardcoded city "${city}" (got "${p.detectedLocationClean}")`);
    assert(p.location === city || p.location.includes(city), `Preserved exact location "${city}" in task location`);
    assert(p.hasLocationConflict === false, `No conflict when auto-detecting for "${city}"`);
  }

  // TEST G: Procedure generation with Thane (preserves Thane as location and discovers Maharashtra official portals)
  console.log('\n--- TEST G: Procedure Generation with Thane ---');
  const resolvedThane = {
    task: 'Ration Card Application & Modification',
    location: 'Thane',
    canonicalKey: 'dynamic_civic_task',
    serviceCategory: 'Food, Civil Supplies & Consumer Protection',
    serviceType: 'Public Distribution System'
  };
  const procThane = await AIExtractorService.extractProcedure(resolvedThane);
  assert(procThane.location === 'Thane', `Roadmap jurisdiction preserved as Thane (got "${procThane.location}")`);
  assert(procThane.sources.length >= 2, `Discovered official sources for Thane/Maharashtra`);
  assert(procThane.steps.length >= 3, `Extracted procedural steps for Thane`);
  assert(procThane.steps[0].description.includes('Thane'), `Step description refers specifically to Thane`);

  console.log(`\n========================================`);
  console.log(`GENERAL LOCATION DETECTION TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
