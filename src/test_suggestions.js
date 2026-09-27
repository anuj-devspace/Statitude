import { CivicSuggestionService } from './services/civicSuggestionService.js';
import { TaskParser } from './services/taskParser.js';

const testCases = [
  // 1. Critical Prefix & Disambiguation test cases
  {
    query: 'pas',
    expectedSubstrings: ['Passport'],
    forbiddenSubstrings: ['PAN', 'Ration', 'Water', 'Voter', 'Driving', 'Marriage']
  },
  {
    query: 'passport',
    expectedSubstrings: ['New Passport Application', 'Passport Re-issue'],
    forbiddenSubstrings: ['PAN', 'Ration']
  },
  {
    query: 'passprt',
    expectedSubstrings: ['Passport Application', 'Passport Re-issue'],
    forbiddenSubstrings: ['PAN', 'Ration']
  },
  {
    query: 'pan',
    expectedSubstrings: ['New PAN Card Application', 'PAN Card Correction'],
    forbiddenSubstrings: ['Passport', 'Ration']
  },
  {
    query: 'aadhaar',
    expectedSubstrings: ['Aadhaar Enrolment', 'Update Aadhaar Address', 'Update Aadhaar Details'],
    forbiddenSubstrings: ['Passport', 'PAN']
  },
  {
    query: 'aadahr',
    expectedSubstrings: ['Aadhaar'],
    forbiddenSubstrings: ['Passport', 'PAN']
  },
  {
    query: 'birth',
    expectedSubstrings: ['Birth Certificate'],
    forbiddenSubstrings: ['Passport', 'PAN']
  },
  {
    query: 'birht',
    expectedSubstrings: ['Birth Certificate'],
    forbiddenSubstrings: ['Passport', 'PAN']
  },
  {
    query: 'ration',
    expectedSubstrings: ['Ration Card', 'Ration Card Transfer', 'Ration Card Update'],
    forbiddenSubstrings: ['Passport', 'PAN']
  },
  {
    query: 'certificate',
    expectedSubstrings: ['Birth Certificate', 'Death Certificate', 'Marriage Certificate'],
    forbiddenSubstrings: ['Passport', 'Driving Licence']
  },
  {
    query: 'driving',
    expectedSubstrings: ['New Driving Licence', 'Driving Licence Renewal'],
    forbiddenSubstrings: ['Passport', 'Ration']
  },

  // 2. Comprehensive service queries
  { query: 'cert', expectedSubstrings: ['Birth Certificate', 'Death Certificate', 'Marriage Certificate'] },
  { query: 'death', expectedSubstrings: ['Death Certificate'] },
  { query: 'marriage', expectedSubstrings: ['Marriage Certificate', 'Marriage Registration'] },
  { query: 'business', expectedSubstrings: ['Shop & Establishment Registration', 'Trade Licence', 'MSME / Udyam Registration', 'GST Registration'] },
  { query: 'property', expectedSubstrings: ['Property Tax', 'Property Registration'] },
  { query: 'water', expectedSubstrings: ['New Water Connection', 'Water Bill', 'Water Connection Transfer'] },
  { query: 'voter', expectedSubstrings: ['New Voter Registration', 'Voter ID Update', 'Address Change in Voter ID'] },
  { query: 'income', expectedSubstrings: ['Income Certificate'] },
  { query: 'domicile', expectedSubstrings: ['Domicile / Residence Certificate'] },
  { query: 'caste', expectedSubstrings: ['Caste Certificate'] },
  { query: 'license', expectedSubstrings: ['Driving Licence', 'Trade Licence'] },
  { query: 'tax', expectedSubstrings: ['Property Tax', 'Water Bill'] },
  { query: 'I want to register a birth certificate in Mumbai', expectedSubstrings: ['Birth Certificate'] }
];

console.log('--- Testing CivicSuggestionService Relevance & Disambiguation ---');
let allPassed = true;

for (const tc of testCases) {
  const suggestions = CivicSuggestionService.getSuggestions(tc.query, 6);
  const titles = suggestions.map(s => s.title);
  
  console.log(`\nQuery: "${tc.query}" -> ${suggestions.length} suggestions:`);
  titles.forEach(t => console.log(`  - ${t}`));

  // Check expected
  if (tc.expectedSubstrings) {
    for (const expected of tc.expectedSubstrings) {
      const found = titles.some(t => t.toLowerCase().includes(expected.toLowerCase()));
      if (!found) {
        console.error(`  ❌ FAILED: Expected suggestion containing "${expected}", but not found.`);
        allPassed = false;
      } else {
        console.log(`  ✓ Matched expected: "${expected}"`);
      }
    }
  }

  // Check forbidden
  if (tc.forbiddenSubstrings) {
    for (const forbidden of tc.forbiddenSubstrings) {
      const forbiddenFound = titles.find(t => t.toLowerCase().includes(forbidden.toLowerCase()));
      if (forbiddenFound) {
        console.error(`  ❌ FAILED: Forbidden match found for "${tc.query}": "${forbiddenFound}" (matches forbidden: "${forbidden}")`);
        allPassed = false;
      } else {
        console.log(`  ✓ Correctly excluded forbidden: "${forbidden}"`);
      }
    }
  }
}

if (allPassed) {
  console.log('\n🎉 ALL AUTOCOMPLETE RELEVANCE & DISAMBIGUATION TESTS PASSED!');
} else {
  console.error('\n❌ SOME RELEVANCE TESTS FAILED.');
  process.exit(1);
}
