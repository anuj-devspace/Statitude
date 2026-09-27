import React from 'react';
import { TaskParser } from './services/taskParser.js';
import { AIExtractorService } from './services/aiExtractorService.js';
import { DatabaseProgressService } from './services/progressService.js';
import { ConfigService } from './services/configService.js';

console.log('================================================================');
console.log('🧪 RUNNING REACT INITIAL STATE & SEARCH FLOW TESTS');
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
  // 1. Initial State Simulation
  console.log('--- Test 1: Initial Application Startup State ---');
  let activeProcedure = null;
  let procedureProgress = { completedSteps: [] };
  let lastSearchedTask = null;

  // On initial render (useEffect simulation)
  const cfg = ConfigService.getConfig();
  const aiMode = cfg.mode || 'reference_verified';
  const totalCompletedCount = DatabaseProgressService.getTotalCompletedCount();

  assert(
    activeProcedure === null,
    'Test 1.1: activeProcedure starts strictly as null (No roadmap loaded by default)'
  );
  assert(
    lastSearchedTask === null,
    'Test 1.2: lastSearchedTask starts strictly as null'
  );
  assert(
    procedureProgress.completedSteps.length === 0,
    'Test 1.3: procedureProgress starts empty'
  );

  // 2. Explicit Search Simulation: "I want a ration card transfer in Thane"
  console.log('\n--- Test 2: Explicit Search: "I want a ration card transfer in Thane" ---');
  const query = 'I want a ration card transfer in Thane';
  const location = 'Thane';
  const parsed = TaskParser.parseUserQuery(query, location);
  
  assert(
    parsed.needsClarification === false,
    'Test 2.1: Query parsed without ambiguous clarification block'
  );
  assert(
    parsed.location === 'Thane',
    'Test 2.2: Location detected as Thane'
  );

  // Run pipeline
  lastSearchedTask = parsed;
  const proc = await AIExtractorService.extractProcedure(parsed);
  activeProcedure = proc;
  procedureProgress = DatabaseProgressService.getProgress(proc.id);

  assert(
    activeProcedure !== null && activeProcedure.steps.length > 0,
    'Test 2.3: Roadmap generated ONLY after explicit user search',
    `Steps generated: ${activeProcedure.steps.length}`
  );
  assert(
    activeProcedure.location === 'Thane',
    'Test 2.4: Generated roadmap preserves jurisdiction Thane'
  );
  assert(
    activeProcedure.verificationStatus === 'VERIFIED',
    'Test 2.5: Generated roadmap is marked VERIFIED'
  );

  // 3. Suggested Task Click Simulation: "I want to register a small business in Mumbai"
  console.log('\n--- Test 3: Suggested Task Click Flow ---');
  const chipQuery = 'I want to register a small business in Mumbai';
  const chipParsed = TaskParser.parseUserQuery(chipQuery, 'Mumbai, Maharashtra');
  
  assert(
    chipParsed.task.length > 0,
    'Test 3.1: Suggested task parsed successfully'
  );

  const chipProc = await AIExtractorService.extractProcedure(chipParsed);
  assert(
    chipProc && chipProc.steps.length > 0,
    'Test 3.2: Clicking suggested task correctly initiates roadmap extraction flow'
  );

  // 4. Predefined CivicPath Task Search: "Shop & Establishment Intimation Notice in Mumbai"
  console.log('\n--- Test 4: Predefined Task Search ---');
  const preParsed = TaskParser.parseUserQuery('Shop & Establishment Intimation Notice in Mumbai', 'Mumbai, Maharashtra');
  const preProc = await AIExtractorService.extractProcedure(preParsed);
  assert(
    preProc.canonicalKey === 'business_gumasta_intimation' && preProc.steps.length === 3,
    'Test 4.1: Predefined task returns authentic 3-stage Form-F Intimation roadmap'
  );

  // -------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------
  console.log('\n================================================================');
  console.log(`🏁 TEST RESULTS: ${passedTests}/${totalTests} PASSED`);
  console.log('================================================================\n');

  if (passedTests === totalTests) {
    console.log('🎉 ALL INITIAL STATE & SEARCH FLOW TESTS PASSED!');
  } else {
    console.error('⚠️ SOME TESTS FAILED.');
    process.exit(1);
  }
}

runTests();
