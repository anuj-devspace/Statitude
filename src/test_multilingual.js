import { TaskParser } from './services/taskParser.js';
import { MultilingualService } from './services/multilingualService.js';
import { CivicSuggestionService } from './services/civicSuggestionService.js';

console.log('================================================================');
console.log('🧪 RUNNING CIVICPATH MULTILINGUAL & HINGLISH UNDERSTANDING TESTS');
console.log('================================================================');

let allPassed = true;

const testCases = [
  // 1. English
  {
    category: 'English',
    query: 'I want a birth certificate in Mumbai',
    dropdownLoc: 'Mumbai, Maharashtra',
    expectedTaskContains: 'Birth Certificate',
    expectedLocation: 'Mumbai, Maharashtra',
    expectClarification: false
  },

  // 2. Hinglish
  {
    category: 'Hinglish',
    query: 'mujhe Mumbai me birth certificate banana hai',
    dropdownLoc: 'Mumbai, Maharashtra',
    expectedTaskContains: 'Birth Certificate',
    expectedLocation: 'Mumbai, Maharashtra',
    expectClarification: false
  },
  {
    category: 'Hinglish',
    query: 'aadhaar ka address change karna hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Aadhaar Card Address',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Hinglish',
    query: 'passport banana hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Passport Application',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Hinglish',
    query: 'passport renew karna hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Passport Renewal',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Hinglish',
    query: 'driving licence renew karna hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Driving License',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Hinglish',
    query: 'ration card transfer karna hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Ration Card Transfer',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Hinglish',
    query: 'mumbai me shop register karni hai',
    dropdownLoc: 'Mumbai, Maharashtra',
    expectedTaskContains: 'Shop & Establishment',
    expectedLocation: 'Mumbai, Maharashtra',
    expectClarification: false
  },

  // 3. Hindi (Devanagari)
  {
    category: 'Hindi',
    query: 'मुझे जन्म प्रमाण पत्र बनवाना है',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Birth Certificate',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Hindi',
    query: 'आधार में पता बदलना है',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Aadhaar Card Address',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Hindi',
    query: 'पासपोर्ट बनवाना है',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Passport Application',
    expectedLocation: null,
    expectClarification: false
  },

  // 4. Marathi (Devanagari)
  {
    category: 'Marathi',
    query: 'मला जन्म प्रमाणपत्र काढायचं आहे',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Birth Certificate',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Marathi',
    query: 'आधार कार्डवरचा पत्ता बदलायचा आहे',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Aadhaar Card Address',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Marathi',
    query: 'ड्रायव्हिंग लायसन्स रिन्यू करायचं आहे',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Driving License',
    expectedLocation: null,
    expectClarification: false
  },

  // 5. Mixed Language
  {
    category: 'Mixed',
    query: 'mala Mumbai madhe shop registration karaycha aahe',
    dropdownLoc: 'Mumbai, Maharashtra',
    expectedTaskContains: 'Shop & Establishment',
    expectedLocation: 'Mumbai, Maharashtra',
    expectClarification: false
  },
  {
    category: 'Mixed',
    query: 'mujhe Mumbai mein driving licence renew karna hai',
    dropdownLoc: 'Mumbai, Maharashtra',
    expectedTaskContains: 'Driving License',
    expectedLocation: 'Mumbai, Maharashtra',
    expectClarification: false
  },

  // 6. Non-location vs Explicit Location Disambiguation
  {
    category: 'Location Isolation',
    query: 'mujhe passport banana hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Passport',
    expectedLocation: null,
    expectClarification: false
  },
  {
    category: 'Location Isolation',
    query: 'mujhe Mumbai me passport banana hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Passport',
    expectedLocation: 'Mumbai, Maharashtra',
    expectClarification: false
  },
  {
    category: 'Location Isolation',
    query: 'Pune madhe ration card transfer karna hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Ration Card Transfer',
    expectedLocation: 'Pune, Maharashtra',
    expectClarification: false
  },

  // 7. Typos in Multilingual Queries
  {
    category: 'Multilingual Typos',
    query: 'birth certficate banana hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Birth Certificate',
    expectClarification: false
  },
  {
    category: 'Multilingual Typos',
    query: 'aadahr ka address change',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Aadhaar Card Address',
    expectClarification: false
  },
  {
    category: 'Multilingual Typos',
    query: 'passprt renew karna hai',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Passport Renewal',
    expectClarification: false
  },
  {
    category: 'Multilingual Typos',
    query: 'drivng licence renew',
    dropdownLoc: 'Auto-detect from query',
    expectedTaskContains: 'Driving License',
    expectClarification: false
  },

  // 8. Ambiguous Request Handling
  {
    category: 'Ambiguity',
    query: 'certificate banana hai',
    dropdownLoc: 'Auto-detect from query',
    expectClarification: true
  }
];

for (const [idx, tc] of testCases.entries()) {
  const parsed = TaskParser.parseUserQuery(tc.query, tc.dropdownLoc);
  
  console.log(`\n[Test ${idx + 1}] [${tc.category}] "${tc.query}"`);
  console.log(`  -> Task: "${parsed.task}"`);
  console.log(`  -> Location: "${parsed.location || 'none'}"`);
  console.log(`  -> Detected Language: "${parsed.detectedLanguage}"`);
  console.log(`  -> Understood As: "${parsed.understoodAs || 'n/a'}"`);

  // Verify task match
  if (tc.expectedTaskContains) {
    if (!parsed.task || !parsed.task.toLowerCase().includes(tc.expectedTaskContains.toLowerCase())) {
      console.error(`  ❌ FAILED: Expected task containing "${tc.expectedTaskContains}", got "${parsed.task}"`);
      allPassed = false;
    } else {
      console.log(`  ✅ [PASS] Task matched: "${parsed.task}"`);
    }
  }

  // Verify location match
  if (tc.expectedLocation !== undefined) {
    const locClean = parsed.location || null;
    if (tc.expectedLocation === null && locClean !== null && locClean !== '') {
      console.error(`  ❌ FAILED: Expected no location, but got "${locClean}"`);
      allPassed = false;
    } else if (tc.expectedLocation !== null && (!locClean || !locClean.includes(tc.expectedLocation.split(',')[0]))) {
      console.error(`  ❌ FAILED: Expected location "${tc.expectedLocation}", but got "${locClean}"`);
      allPassed = false;
    } else {
      console.log(`  ✅ [PASS] Location matched: "${locClean || 'none'}"`);
    }
  }

  // Verify clarification requirement
  if (tc.expectClarification !== undefined) {
    if (tc.expectClarification && !parsed.needsClarification) {
      console.error('  ❌ FAILED: Expected clarification for ambiguous query, but none was triggered.');
      allPassed = false;
    } else if (!tc.expectClarification && parsed.needsClarification && parsed.clarificationType !== 'location_selection') {
      console.error(`  ❌ FAILED: Unexpected clarification triggered: ${parsed.clarificationType}`);
      allPassed = false;
    } else {
      console.log(`  ✅ [PASS] Clarification state correct (needsClarification: ${parsed.needsClarification})`);
    }
  }
}

// Test multilingual autocomplete suggestions
console.log('\n--- Testing Multilingual Autocomplete Suggestions ---');
const suggTests = [
  { q: 'जन्म प्रमाण', expected: 'Birth Certificate' },
  { q: 'janma dakhla', expected: 'Birth Certificate' },
  { q: 'पासपोर्ट', expected: 'Passport' },
  { q: 'ड्रायव्हिंग', expected: 'Driving Licence' },
  { q: 'पत्ता बदला', expected: 'Aadhaar' }
];

for (const st of suggTests) {
  const suggestions = CivicSuggestionService.getSuggestions(st.q, 5);
  const titles = suggestions.map(s => s.title);
  console.log(`Query: "${st.q}" -> [${titles.join(', ')}]`);
  const found = titles.some(t => t.toLowerCase().includes(st.expected.toLowerCase()));
  if (!found) {
    console.error(`  ❌ FAILED: Expected suggestion containing "${st.expected}" for "${st.q}"`);
    allPassed = false;
  } else {
    console.log(`  ✅ [PASS] Suggestion matched for "${st.q}" -> "${st.expected}"`);
  }
}

console.log('\n================================================================');
if (allPassed) {
  console.log('🎉 ALL MULTILINGUAL & HINGLISH TESTS PASSED SUCCESSFULLY!');
} else {
  console.error('❌ SOME TESTS FAILED.');
  process.exit(1);
}
