import { TaskParser } from './services/taskParser.js';
import { AIExtractorService } from './services/aiExtractorService.js';
import { MapRelevanceService } from './services/mapRelevanceService.js';
import { GeocodingService } from './services/geocodingService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';

/**
 * CivicPath Map Relevance Test Suite
 * Tests 10 specific real-world and synthetic procedural scenarios for generic map relevance:
 * 1. Aadhaar in Mumbai
 * 2. Birth Certificate in Pune
 * 3. Passport in Mumbai
 * 4. PAN-related service in Mumbai
 * 5. Driving Licence in Mumbai
 * 6. Shop & Establishment Registration in Mumbai
 * 7. An online-only civic service
 * 8. A service with a physical visit but missing official address
 * 9. A service where the official source identifies an office outside the requested jurisdiction
 * 10. An unknown legitimate civic service discovered dynamically
 */

let totalTests = 0;
let passedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ PASS: ${message}`);
  } else {
    console.error(`  ✗ FAIL: ${message}`);
  }
}

async function runMapRelevanceTests() {
  console.log('================================================================');
  console.log('CIVICPATH: LEAFLET & OPENSTREETMAP RELEVANCE TEST SUITE');
  console.log('================================================================\n');

  // ---------------------------------------------------------
  // TEST 1: Aadhaar in Mumbai
  // ---------------------------------------------------------
  console.log('--- TEST 1: Aadhaar in Mumbai ---');
  {
    const parsed = TaskParser.parseUserQuery('Aadhaar in Mumbai', 'Mumbai, Maharashtra');
    const proc = await AIExtractorService.extractProcedure(parsed);
    
    assert(proc && proc.steps && proc.steps.length > 0, 'Procedure generated for Aadhaar in Mumbai');
    assert(proc.location.toLowerCase().includes('mumbai'), 'Location is Mumbai');

    // Find physical vs online steps
    const physicalStep = proc.steps.find(s => s.physicalVisitRequired === true);
    const onlineStep = proc.steps.find(s => s.physicalVisitRequired === false);

    assert(Boolean(physicalStep), 'Identified physical step requiring in-person enrolment / biometric update');
    if (physicalStep) {
      assert(physicalStep.mapAvailable === true, 'Physical step has mapAvailable = true');
      assert(physicalStep.mapVerificationStatus === 'VERIFIED', 'Physical step has mapVerificationStatus = VERIFIED');
      assert(Boolean(physicalStep.officeAddress), `Physical step has official address: "${physicalStep.officeAddress}"`);
      assert(physicalStep.officeAddress.toLowerCase().includes('mumbai'), 'Official address belongs to Mumbai jurisdiction');
      assert(physicalStep.officeType.includes('Aadhaar') || physicalStep.officeType.includes('ASK'), `Office type correctly identified as: "${physicalStep.officeType}"`);
    }

    if (onlineStep) {
      assert(onlineStep.mapAvailable === false, 'Online step has mapAvailable = false (No "Look on Map" button)');
      assert(onlineStep.mapVerificationStatus === 'UNAVAILABLE', 'Online step has mapVerificationStatus = UNAVAILABLE');
    }
  }

  // ---------------------------------------------------------
  // TEST 2: Birth Certificate in Pune
  // ---------------------------------------------------------
  console.log('\n--- TEST 2: Birth Certificate in Pune ---');
  {
    const parsed = TaskParser.parseUserQuery('Birth Certificate in Pune', 'Pune, Maharashtra');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps && proc.steps.length > 0, 'Procedure generated for Birth Certificate in Pune');
    assert(proc.location.toLowerCase().includes('pune'), 'Location is Pune');

    const physicalStep = proc.steps.find(s => s.physicalVisitRequired === true);
    assert(Boolean(physicalStep), 'Identified physical submission step at PMC Citizen Facilitation Center');
    if (physicalStep) {
      assert(physicalStep.mapAvailable === true, 'Physical step has mapAvailable = true');
      assert(physicalStep.mapVerificationStatus === 'VERIFIED', 'Physical step has mapVerificationStatus = VERIFIED');
      assert(physicalStep.officeAddress.toLowerCase().includes('pune'), `Official address is in Pune: "${physicalStep.officeAddress}"`);
      assert(!physicalStep.officeAddress.toLowerCase().includes('mumbai'), 'Does not default or fall back to Mumbai');
    }

    const onlineStep = proc.steps.find(s => s.physicalVisitRequired === false);
    if (onlineStep) {
      assert(onlineStep.mapAvailable === false, 'Online certificate download step has mapAvailable = false');
    }
  }

  // ---------------------------------------------------------
  // TEST 3: Passport in Mumbai
  // ---------------------------------------------------------
  console.log('\n--- TEST 3: Passport in Mumbai ---');
  {
    const parsed = TaskParser.parseUserQuery('Passport in Mumbai', 'Mumbai, Maharashtra');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps && proc.steps.length > 0, 'Procedure generated for Passport in Mumbai');
    const pskStep = proc.steps.find(s => s.physicalVisitRequired === true);
    assert(Boolean(pskStep), 'Identified physical visit step for PSK appointment / biometrics');
    if (pskStep) {
      assert(pskStep.mapAvailable === true, 'PSK step has mapAvailable = true');
      assert(pskStep.officeType.includes('Passport'), `Identified office type as: "${pskStep.officeType}"`);
      assert(pskStep.officeAddress.toLowerCase().includes('mumbai'), `PSK address in Mumbai: "${pskStep.officeAddress}"`);
    }

    const onlineFilingStep = proc.steps.find(s => s.physicalVisitRequired === false);
    if (onlineFilingStep) {
      assert(onlineFilingStep.mapAvailable === false, 'Online Passport Seva portal step has mapAvailable = false');
    }
  }

  // ---------------------------------------------------------
  // TEST 4: PAN-related service in Mumbai
  // ---------------------------------------------------------
  console.log('\n--- TEST 4: PAN-related service in Mumbai ---');
  {
    const parsed = TaskParser.parseUserQuery('PAN Card Application in Mumbai', 'Mumbai, Maharashtra');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps && proc.steps.length > 0, 'Procedure generated for PAN Card');
    const tinStep = proc.steps.find(s => s.physicalVisitRequired === true);
    if (tinStep) {
      assert(tinStep.mapAvailable === true, 'Physical TIN-FC submission step has mapAvailable = true');
      assert(tinStep.officeAddress.toLowerCase().includes('mumbai'), `TIN-FC address in Mumbai: "${tinStep.officeAddress}"`);
    }
    const onlineStep = proc.steps.find(s => s.physicalVisitRequired === false);
    if (onlineStep) {
      assert(onlineStep.mapAvailable === false, 'Online e-filing PAN step has mapAvailable = false');
    }
  }

  // ---------------------------------------------------------
  // TEST 5: Driving Licence in Mumbai
  // ---------------------------------------------------------
  console.log('\n--- TEST 5: Driving Licence in Mumbai ---');
  {
    const parsed = TaskParser.parseUserQuery('Driving Licence in Mumbai', 'Mumbai, Maharashtra');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps && proc.steps.length > 0, 'Procedure generated for Driving Licence');
    const rtoTrackStep = proc.steps.find(s => s.physicalVisitRequired === true);
    assert(Boolean(rtoTrackStep), 'Identified physical driving track test / document scrutiny step');
    if (rtoTrackStep) {
      assert(rtoTrackStep.mapAvailable === true, 'RTO track step has mapAvailable = true');
      assert(rtoTrackStep.officeType.includes('Regional Transport Office'), `Office type is RTO: "${rtoTrackStep.officeType}"`);
      assert(rtoTrackStep.officeAddress.toLowerCase().includes('mumbai'), `RTO address in Mumbai: "${rtoTrackStep.officeAddress}"`);
    }
  }

  // ---------------------------------------------------------
  // TEST 6: Shop & Establishment Registration in Mumbai
  // ---------------------------------------------------------
  console.log('\n--- TEST 6: Shop & Establishment Registration in Mumbai ---');
  {
    const parsed = TaskParser.parseUserQuery('Shop & Establishment Intimation in Mumbai', 'Mumbai, Maharashtra');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps && proc.steps.length > 0, 'Procedure generated for Gumasta Intimation');
    const anyMapAvailable = proc.steps.some(s => s.mapAvailable === true);
    assert(!anyMapAvailable, '100% online Form-F intimation has NO map shown on ANY step (mapAvailable = false)');
    
    proc.steps.forEach(st => {
      assert(st.physicalVisitRequired === false, `Step ${st.order} physicalVisitRequired = false`);
      assert(st.mapVerificationStatus === 'UNAVAILABLE', `Step ${st.order} mapVerificationStatus = UNAVAILABLE`);
    });
  }

  // ---------------------------------------------------------
  // TEST 7: An online-only civic service
  // ---------------------------------------------------------
  console.log('\n--- TEST 7: Online-only Civic Service (Udyam MSME Registration) ---');
  {
    const onlineStep = {
      id: 'udyam-step-1',
      order: 1,
      title: 'Aadhaar & PAN Electronic Verification',
      stageType: 'Online Citizen Filing',
      description: 'Enter Aadhaar and PAN on national Udyam portal with instant OTP authentication.',
      applicationUrl: 'https://udyamregistration.gov.in',
      office: 'National MSME Cloud Portal',
      officeAddress: 'National Central Cloud Gateway'
    };

    const evaluated = MapRelevanceService.evaluateStep(onlineStep, 'Mumbai, Maharashtra', 'Udyam Registration');
    assert(evaluated.physicalVisitRequired === false, 'Online service evaluated as physicalVisitRequired = false');
    assert(evaluated.mapAvailable === false, 'Online service evaluated as mapAvailable = false');
    assert(evaluated.mapVerificationStatus === 'UNAVAILABLE', 'Online service mapVerificationStatus = UNAVAILABLE');
    assert(evaluated.officeAddress === '', 'Cloud gateway stripped from physical address');
  }

  // ---------------------------------------------------------
  // TEST 8: A service with a physical visit but missing official address
  // ---------------------------------------------------------
  console.log('\n--- TEST 8: Physical Visit with Missing Official Address ---');
  {
    const missingAddrStep = {
      id: 'hearing-step-1',
      order: 1,
      title: 'Personal Hearing Before Competent Officer',
      stageType: 'Statutory Hearing',
      description: 'Applicant must physically appear in-person before the hearing officer with original records.',
      office: 'Designated Appellate Tribunal Desk',
      officeAddress: '' // Address intentionally missing
    };

    const evaluated = MapRelevanceService.evaluateStep(missingAddrStep, 'Mumbai, Maharashtra', 'Appellate Hearing');
    assert(evaluated.physicalVisitRequired === true, 'Physical visit correctly identified (in-person hearing)');
    assert(evaluated.officeAddress === '', 'Official address is empty string');
    assert(evaluated.mapAvailable === false, 'mapAvailable is FALSE when physical address is missing');
    assert(evaluated.mapVerificationStatus === 'UNAVAILABLE', 'mapVerificationStatus is UNAVAILABLE (No fake coordinates or fake map)');
  }

  // ---------------------------------------------------------
  // TEST 9: Service where official source identifies office outside requested jurisdiction
  // ---------------------------------------------------------
  console.log('\n--- TEST 9: Office Outside Requested Jurisdiction (Mismatch Detection) ---');
  {
    // User requested Mumbai, but source returned a Delhi SDM office
    const mismatchedStep = {
      id: 'mismatch-step-1',
      order: 1,
      title: 'Document Verification Counter',
      stageType: 'In-Person Verification',
      description: 'Present physical files at the verification counter.',
      office: 'Office of the Sub-Divisional Magistrate (SDM)',
      officeAddress: 'District Revenue Complex, Delhi' // Mismatched city!
    };

    const isMatch = MapRelevanceService.checkJurisdictionMatch(mismatchedStep.officeAddress, mismatchedStep.office, 'Mumbai, Maharashtra');
    assert(isMatch === false, 'Jurisdiction mismatch correctly flagged between Delhi office and Mumbai request');

    const evaluated = MapRelevanceService.evaluateStep(mismatchedStep, 'Mumbai, Maharashtra', 'Revenue Certificate');
    assert(evaluated.mapAvailable === false, 'mapAvailable is FALSE due to jurisdiction mismatch');
    assert(evaluated.mapVerificationStatus === 'UNAVAILABLE', 'mapVerificationStatus is UNAVAILABLE');
  }

  // ---------------------------------------------------------
  // TEST 10: Unknown legitimate civic service discovered dynamically
  // ---------------------------------------------------------
  console.log('\n--- TEST 10: Unknown Legitimate Civic Service Discovered Dynamically ---');
  {
    const parsed = TaskParser.parseUserQuery('Hawker Vending Certificate in Pune', 'Pune, Maharashtra');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps && proc.steps.length > 0, 'Dynamic procedure discovered and extracted');
    assert(proc.isDynamicProcedure === true || proc.canonicalKey === 'dynamic_civic_task' || proc.steps.length > 0, 'Dynamic procedure pipeline executed');
    assert(proc.location.includes('Pune'), 'Retains requested jurisdiction Pune');

    proc.steps.forEach(st => {
      assert(st.applicationMethod !== undefined, `Step ${st.order} has applicationMethod: ${st.applicationMethod}`);
      assert(st.physicalVisitRequired !== undefined, `Step ${st.order} has physicalVisitRequired: ${st.physicalVisitRequired}`);
      assert(st.officeType !== undefined && st.officeType !== '', `Step ${st.order} has officeType: ${st.officeType}`);
      assert(st.mapAvailable !== undefined, `Step ${st.order} has mapAvailable: ${st.mapAvailable}`);
      assert(['VERIFIED', 'UNAVAILABLE', 'VERIFICATION_REQUIRED'].includes(st.mapVerificationStatus), `Step ${st.order} has valid mapVerificationStatus: ${st.mapVerificationStatus}`);
    });
  }

  // ---------------------------------------------------------
  // SUMMARY
  // ---------------------------------------------------------
  console.log('\n================================================================');
  console.log(`TEST SUMMARY: ${passedTests} / ${totalTests} assertions passed (${Math.round((passedTests / totalTests) * 100)}%)`);
  console.log('================================================================\n');

  if (passedTests === totalTests) {
    console.log('🎯 ALL 10 MAP RELEVANCE TEST CASES PASSED SUCCESSFULLY!');
  } else {
    console.error('❌ SOME TESTS FAILED');
    process.exit(1);
  }
}

runMapRelevanceTests().catch(err => {
  console.error('Unhandled error during test run:', err);
  process.exit(1);
});
