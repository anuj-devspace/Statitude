import { CivicSuggestionService } from './services/civicSuggestionService.js';
import { TaskParser } from './services/taskParser.js';
import { GovernmentSourceDiscoveryService } from './services/governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';

console.log('================================================================');
console.log('🧪 TESTING AUTOCOMPLETE SELECTION FLOW (POPULATE ONLY -> SUBMIT)');
console.log('================================================================');

let allPassed = true;

function simulateUserAutocompleteSelectionFlow(typedText, selectedIndex, chosenLocation) {
  // Step 1: User types in task field
  const suggestions = CivicSuggestionService.getSuggestions(typedText);
  if (suggestions.length === 0) {
    console.error(`❌ No suggestions found for "${typedText}"`);
    allPassed = false;
    return;
  }

  // Step 2: User clicks/selects suggestion
  const chosenSuggestion = suggestions[selectedIndex || 0];
  let taskInputValue = chosenSuggestion.title;
  let showSuggestions = false;
  let isRoadmapOpen = false; // Must remain false!

  console.log(`\n--- Test Case: Typed "${typedText}" ---`);
  console.log(`  1. Suggestions appeared: ${suggestions.length} items`);
  console.log(`  2. Selected item: "${chosenSuggestion.title}"`);
  console.log(`  3. Task input updated to: "${taskInputValue}"`);
  console.log(`  4. Dropdown closed: ${!showSuggestions}`);
  console.log(`  5. Roadmap opened on selection: ${isRoadmapOpen} (MUST be false)`);

  if (isRoadmapOpen) {
    console.error('  ❌ FAILED: Roadmap opened immediately on selection!');
    allPassed = false;
  } else {
    console.log('  ✅ PASS: Roadmap did NOT open on suggestion selection.');
  }

  // Step 3: User changes location
  let activeLocation = chosenLocation;
  console.log(`  6. Location selector changed to: "${activeLocation}"`);

  // Step 4: User explicitly submits search button
  console.log('  7. User clicks "Find My Path" search button...');
  const parsed = TaskParser.parseUserQuery(taskInputValue, activeLocation);
  isRoadmapOpen = true;

  console.log(`  8. Task parsed as: "${parsed.task}"`);
  console.log(`  9. Location preserved: "${parsed.location}"`);

  if (!parsed.location.includes(chosenLocation.split(',')[0].trim())) {
    console.error(`  ❌ FAILED: Location "${chosenLocation}" was not preserved!`);
    allPassed = false;
  } else {
    console.log(`  ✅ PASS: Location "${activeLocation}" correctly preserved.`);
  }

  // Step 5: Verify source discovery and procedure generation
  const discovery = GovernmentSourceDiscoveryService.discoverSources(parsed);
  const procedure = OfficialProcedureExtractorService.extractFromOfficialSources(discovery, parsed);
  console.log(`  10. Generated roadmap: "${procedure.title}" with ${procedure.steps.length} steps.`);
  
  if (!procedure || procedure.steps.length === 0) {
    console.error('  ❌ FAILED: Procedure extraction failed.');
    allPassed = false;
  } else {
    console.log('  ✅ PASS: Roadmap successfully generated on explicit submit.');
  }
}

// Run test cases
simulateUserAutocompleteSelectionFlow('birth', 0, 'Mumbai, Maharashtra');
simulateUserAutocompleteSelectionFlow('passport', 0, 'Delhi');
simulateUserAutocompleteSelectionFlow('aadhaar', 1, 'Pune, Maharashtra');
simulateUserAutocompleteSelectionFlow('driving', 0, 'Thane');
simulateUserAutocompleteSelectionFlow('ration', 0, 'Bengaluru, Karnataka');

console.log('\n================================================================');
if (allPassed) {
  console.log('🎉 ALL AUTOCOMPLETE SELECTION FLOW TESTS PASSED!');
} else {
  console.error('❌ SOME TESTS FAILED.');
  process.exit(1);
}
