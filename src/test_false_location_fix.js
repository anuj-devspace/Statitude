import { TaskParser } from './services/taskParser.js';
import { AIExtractorService } from './services/aiExtractorService.js';

console.log('================================================================');
console.log('TEST SUITE: FALSE LOCATION DETECTION FIX & JURISDICTION SEPARATION');
console.log('================================================================\n');

let passed = 0;
let total = 0;

function assert(condition, message) {
  total++;
  if (condition) {
    console.log(`  ✅ [PASS] ${message}`);
    passed++;
  } else {
    console.error(`  ❌ [FAIL] ${message}`);
  }
}

async function runTests() {
  const DEFAULT_DROPDOWN = 'Mumbai, Maharashtra';

  // ----------------------------------------------------
  // TEST A: "I want to apply for a passport"
  // ----------------------------------------------------
  console.log('--- TEST A: "I want to apply for a passport" ---');
  const resA = TaskParser.parseUserQuery("I want to apply for a passport", DEFAULT_DROPDOWN);
  assert(/passport/i.test(resA.task), `Task is Passport: "${resA.task}"`);
  assert(resA.detectedLocation === null, `Location mentioned in query is NONE (got ${resA.detectedLocation})`);
  assert(resA.hasLocationConflict === false, 'No location conflict with dropdown');
  assert(resA.needsClarification === false, 'No clarification modal triggered');
  assert(resA.location === DEFAULT_DROPDOWN, `Uses selected dropdown location: "${resA.location}"`);

  // ----------------------------------------------------
  // TEST B: "I want to apply for a passport in Mumbai"
  // ----------------------------------------------------
  console.log('\n--- TEST B: "I want to apply for a passport in Mumbai" ---');
  const resB = TaskParser.parseUserQuery("I want to apply for a passport in Mumbai", DEFAULT_DROPDOWN);
  assert(/passport/i.test(resB.task), `Task is Passport: "${resB.task}"`);
  assert(resB.detectedLocationClean === 'Mumbai', `Location detected from query is Mumbai (got ${resB.detectedLocationClean})`);
  assert(resB.hasLocationConflict === false, 'No conflict with Mumbai dropdown');
  assert(resB.location === 'Mumbai, Maharashtra', `Final location is Mumbai: "${resB.location}"`);

  // ----------------------------------------------------
  // TEST C: "I want to update my Aadhaar address"
  // ----------------------------------------------------
  console.log('\n--- TEST C: "I want to update my Aadhaar address" ---');
  const resC = TaskParser.parseUserQuery("I want to update my Aadhaar address", DEFAULT_DROPDOWN);
  assert(/aadhaar/i.test(resC.task), `Task is Aadhaar: "${resC.task}"`);
  assert(resC.detectedLocation === null, `Location mentioned in query is NONE (got ${resC.detectedLocation})`);
  assert(resC.hasLocationConflict === false, 'No location conflict with dropdown');
  assert(resC.needsClarification === false, 'No clarification needed');
  assert(resC.location === DEFAULT_DROPDOWN, `Uses selected dropdown location: "${resC.location}"`);

  // ----------------------------------------------------
  // TEST D: "I want to update my Aadhaar address in Mumbai"
  // ----------------------------------------------------
  console.log('\n--- TEST D: "I want to update my Aadhaar address in Mumbai" ---');
  const resD = TaskParser.parseUserQuery("I want to update my Aadhaar address in Mumbai", DEFAULT_DROPDOWN);
  assert(/aadhaar/i.test(resD.task), `Task is Aadhaar: "${resD.task}"`);
  assert(resD.detectedLocationClean === 'Mumbai', `Location detected from query is Mumbai (got ${resD.detectedLocationClean})`);
  assert(resD.hasLocationConflict === false, 'No conflict with Mumbai dropdown');
  assert(resD.location === 'Mumbai, Maharashtra', `Final location is Mumbai: "${resD.location}"`);

  // ----------------------------------------------------
  // TEST E: "I want to apply for a PAN card"
  // ----------------------------------------------------
  console.log('\n--- TEST E: "I want to apply for a PAN card" ---');
  const resE = TaskParser.parseUserQuery("I want to apply for a PAN card", DEFAULT_DROPDOWN);
  assert(/pan/i.test(resE.task), `Task is PAN: "${resE.task}"`);
  assert(resE.detectedLocation === null, `Location mentioned in query is NONE (got ${resE.detectedLocation})`);
  assert(resE.hasLocationConflict === false, 'No location conflict with dropdown');
  assert(resE.location === DEFAULT_DROPDOWN, `Uses selected dropdown location: "${resE.location}"`);

  // ----------------------------------------------------
  // TEST F: "I want to apply for a PAN card in Thane"
  // ----------------------------------------------------
  console.log('\n--- TEST F: "I want to apply for a PAN card in Thane" ---');
  const resF = TaskParser.parseUserQuery("I want to apply for a PAN card in Thane", DEFAULT_DROPDOWN);
  assert(/pan/i.test(resF.task), `Task is PAN: "${resF.task}"`);
  assert(resF.detectedLocationClean === 'Thane', `Location detected from query is Thane (got ${resF.detectedLocationClean})`);
  assert(resF.hasLocationConflict === true, 'Detected location conflict (Thane vs Mumbai)');
  assert(resF.clarificationType === 'location_conflict', 'Triggers location conflict clarification');

  // ----------------------------------------------------
  // TEST G: "I want to apply for a driving licence in Pune"
  // ----------------------------------------------------
  console.log('\n--- TEST G: "I want to apply for a driving licence in Pune" ---');
  const resG = TaskParser.parseUserQuery("I want to apply for a driving licence in Pune", "Pune, Maharashtra");
  assert(resG.canonicalKey === 'driving_license', `Task is Driving Licence (got canonicalKey=${resG.canonicalKey})`);
  assert(resG.detectedLocationClean === 'Pune', `Location detected from query is Pune (got ${resG.detectedLocationClean})`);
  assert(resG.hasLocationConflict === false, 'No conflict with Pune dropdown');
  assert(resG.location === 'Pune, Maharashtra', `Location is Pune: "${resG.location}"`);

  // ----------------------------------------------------
  // TEST H: "I want to register a small business in Mumbai"
  // ----------------------------------------------------
  console.log('\n--- TEST H: "I want to register a small business in Mumbai" ---');
  const resH = TaskParser.parseUserQuery("I want to register a small business in Mumbai", DEFAULT_DROPDOWN);
  assert(/business/i.test(resH.task), `Task is Business: "${resH.task}"`);
  assert(resH.detectedLocationClean === 'Mumbai', `Location detected from query is Mumbai (got ${resH.detectedLocationClean})`);
  assert(resH.hasLocationConflict === false, 'No location conflict');

  // ----------------------------------------------------
  // TEST I: "Address change in Aadhaar"
  // ----------------------------------------------------
  console.log('\n--- TEST I: "Address change in Aadhaar" ---');
  const resI = TaskParser.parseUserQuery("Address change in Aadhaar", DEFAULT_DROPDOWN);
  assert(/aadhaar/i.test(resI.task), `Task is Aadhaar: "${resI.task}"`);
  assert(resI.detectedLocation === null, `Location in query is strictly NONE (Aadhaar is not a location! got ${resI.detectedLocation})`);
  assert(resI.hasLocationConflict === false, 'No false location conflict');

  // ----------------------------------------------------
  // TEST J: "Renewal of driving licence"
  // ----------------------------------------------------
  console.log('\n--- TEST J: "Renewal of driving licence" ---');
  const resJ = TaskParser.parseUserQuery("Renewal of driving licence", DEFAULT_DROPDOWN);
  assert(resJ.canonicalKey === 'driving_license', `Task is Driving Licence (got ${resJ.canonicalKey})`);
  assert(resJ.detectedLocation === null, `Location in query is NONE (got ${resJ.detectedLocation})`);
  assert(resJ.hasLocationConflict === false, 'No false location conflict');

  // ----------------------------------------------------
  // TEST K: Pipeline End-to-End Verification
  // ----------------------------------------------------
  console.log('\n--- TEST K: End-to-End Roadmap Extraction for "I want to apply for a passport" ---');
  const procA = await AIExtractorService.extractProcedure(resA);
  assert(procA.steps && procA.steps.length >= 3, `Roadmap generated with ${procA.steps.length} steps`);
  assert(procA.sources.some(s => s.url.includes('passportindia.gov.in')), 'Grounded in official MEA portal');
  assert(procA.location === DEFAULT_DROPDOWN, `Preserves dropdown location: "${procA.location}"`);

  console.log('\n================================================================');
  console.log(`FINAL RESULTS: ${passed} / ${total} TESTS PASSED`);
  console.log('================================================================');

  if (passed !== total) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
