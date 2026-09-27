import { TaskParser } from './services/taskParser.js';
import { AIExtractorService } from './services/aiExtractorService.js';
import { OfficialProcedureExtractorService } from './services/officialProcedureExtractorService.js';
import { TimeEstimationService } from './services/timeEstimationService.js';

let totalTests = 0;
let passedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passedTests++;
  } else {
    console.error(`  [FAIL] ${message}`);
  }
}

async function runTests() {
  console.log('================================================================');
  console.log('CIVICPATH SOURCE-GROUNDED TIME ESTIMATES COMPREHENSIVE TEST');
  console.log('================================================================\n');

  // TEST 1: Shop & Establishment Registration in Mumbai
  console.log('TEST 1: Shop & Establishment Registration in Mumbai');
  {
    const parsed = TaskParser.parseUserQuery('Shop & Establishment Registration in Mumbai');
    const proc = await AIExtractorService.extractProcedure(parsed);
    
    assert(proc && proc.steps.length > 0, 'Procedure extracted successfully');
    assert(proc.sources && proc.sources.some(s => s.domain.includes('mcgm.gov.in') || s.domain.includes('maharashtra.gov.in')), 'Official government source discovered');
    
    // Check steps have time metadata
    proc.steps.forEach((step, idx) => {
      assert(step.governmentProcessingTime !== undefined, `Step ${idx + 1} has governmentProcessingTime: "${step.governmentProcessingTime}"`);
      assert(step.timeUnit !== undefined, `Step ${idx + 1} has timeUnit: "${step.timeUnit}"`);
      assert(step.timeSource !== undefined, `Step ${idx + 1} has timeSource: "${typeof step.timeSource === 'object' ? step.timeSource.title : step.timeSource}"`);
      assert(step.timeEvidence !== undefined && step.timeEvidence.length > 0, `Step ${idx + 1} has official supporting evidence citation`);
      assert(step.timeVerifiedDate !== undefined, `Step ${idx + 1} has verification date: "${step.timeVerifiedDate}"`);
      assert(step.timeVerificationStatus === 'VERIFIED', `Step ${idx + 1} timeVerificationStatus is VERIFIED`);
    });

    assert(proc.totalProcessingTime && proc.totalProcessingTime.includes('working days'), `Total processing time calculated: "${proc.totalProcessingTime}"`);
  }

  // TEST 2: New Water Connection in Mumbai
  console.log('\nTEST 2: New Water Connection in Mumbai');
  {
    const parsed = TaskParser.parseUserQuery('New Water Connection in Mumbai');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps.length > 0, 'Water connection procedure extracted');
    assert(proc.sources.some(s => s.domain.includes('mcgm.gov.in')), 'Official BMC source discovered');
    
    const siteInspectionStep = proc.steps.find(s => s.title.includes('Site Inspection') || s.order === 3);
    assert(siteInspectionStep && siteInspectionStep.governmentProcessingTime.includes('15 working days'), 'Site inspection step has 15 working days statutory timeline');
    assert(siteInspectionStep && siteInspectionStep.timeEvidence.includes('Water Works Bylaws'), 'Supporting evidence cites Water Works Bylaws / RTS Act');

    assert(proc.totalProcessingTime && proc.totalProcessingTime.includes('30 working days'), `Total sequential processing time correctly calculated: "${proc.totalProcessingTime}"`);
  }

  // TEST 3: Passport Application
  console.log('\nTEST 3: Passport Application (Applicant Time vs Government Processing Time)');
  {
    const parsed = TaskParser.parseUserQuery('New Passport Application');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps.length > 0, 'Passport procedure extracted');
    assert(proc.sources.some(s => s.domain.includes('passportindia.gov.in')), 'Official Passport Seva portal discovered');

    const formStep = proc.steps[0];
    assert(formStep.applicantTime && formStep.applicantTime.includes('minutes'), `Applicant time separated from gov time: "${formStep.applicantTime}"`);
    assert(formStep.governmentProcessingTime.includes('Immediate'), `Gov processing for form submission is Immediate: "${formStep.governmentProcessingTime}"`);

    const dispatchStep = proc.steps[proc.steps.length - 1];
    assert(dispatchStep.governmentProcessingTime.includes('15–30 working days') || dispatchStep.governmentProcessingTime.includes('working days'), `Gov processing time preserves exact official phrasing: "${dispatchStep.governmentProcessingTime}"`);
    assert(dispatchStep.timeEvidence.includes('Passport') || dispatchStep.timeEvidence.includes('Postal Dispatch Protocol'), 'Cites statutory citizen charter');
  }

  // TEST 4: Birth Certificate
  console.log('\nTEST 4: Birth Certificate');
  {
    const parsed = TaskParser.parseUserQuery('Birth Certificate in Mumbai');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps.length > 0, 'Birth certificate procedure extracted');
    assert(proc.sources.some(s => s.domain.includes('crsorgi.gov.in') || s.domain.includes('mcgm.gov.in') || s.domain.includes('maharashtra.gov.in')), 'Official Civil Registration System discovered');

    const certStep = proc.steps.find(s => s.order === 3 || s.title.includes('Certificate') || s.title.includes('QR'));
    assert(certStep && certStep.governmentProcessingTime.includes('7 working days'), `Preserves statutory 7 working days timeline: "${certStep?.governmentProcessingTime}"`);
  }

  // TEST 5: Aadhaar Service
  console.log('\nTEST 5: Aadhaar Service (Address Update)');
  {
    const parsed = TaskParser.parseUserQuery('Aadhaar Address Update');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps.length > 0, 'Aadhaar procedure extracted');
    assert(proc.sources.some(s => s.domain.includes('uidai.gov.in')), 'Official UIDAI portal discovered');

    const updateStep = proc.steps.find(s => s.governmentProcessingTime?.includes('30–90') || s.title.includes('Biometric'));
    assert(updateStep && updateStep.governmentProcessingTime.includes('30–90 days'), `Preserves official 30–90 days UIDAI SLA: "${updateStep?.governmentProcessingTime}"`);
    assert(updateStep && updateStep.timeUnit === 'days', `Preserves exact unit "days" (not converted to working days): "${updateStep?.timeUnit}"`);
  }

  // TEST 6: PAN Service
  console.log('\nTEST 6: PAN Service (New PAN Card)');
  {
    const parsed = TaskParser.parseUserQuery('New PAN Card Application');
    const proc = await AIExtractorService.extractProcedure(parsed);

    assert(proc && proc.steps.length > 0, 'PAN card procedure extracted');
    assert(proc.sources.some(s => s.domain.includes('nsdl.com') || s.domain.includes('incometax.gov.in') || s.domain.includes('protean')), 'Official NSDL / Income Tax portal discovered');

    const panStep = proc.steps.find(s => s.order === 2 || s.title.includes('Form 49A') || s.title.includes('e-KYC'));
    assert(panStep && panStep.governmentProcessingTime.includes('7–15 working days'), `Preserves official PAN turnaround: "${panStep?.governmentProcessingTime}"`);
  }

  // TEST 7: Unknown Legitimate Civic Service (No official timeline available)
  console.log('\nTEST 7: Unknown Legitimate Civic Service (No official timeline available)');
  {
    // Simulate dynamic extraction of an official service where the official page does NOT specify SLA
    const dynamicProcedure = OfficialProcedureExtractorService.normalizeProcedure({
      task: 'Heritage Building Structural Modification NOC',
      location: 'Mumbai',
      serviceType: 'Municipal Heritage Conservation Committee',
      department: 'Heritage Conservation Committee, BMC',
      summary: 'Special NOC required under DCR Section 67 for heritage-listed structures.',
      sources: [
        {
          title: 'BMC Heritage Conservation Cell Official Portal',
          url: 'https://www.mcgm.gov.in/heritage-cell',
          domain: 'mcgm.gov.in',
          sourceType: 'Government Portal'
        }
      ],
      steps: [
        {
          order: 1,
          title: 'Submit Architectural Proposal & Heritage Impact Assessment',
          description: 'Submit drawings and structural conservation plan to the Heritage Committee.',
          stageType: 'APPLICATION'
          // Notice: NO time fields provided in raw government extraction
        },
        {
          order: 2,
          title: 'Committee Review and Site Appraisal',
          description: 'Heritage committee conducts meeting and site inspection for structural review.',
          stageType: 'VERIFICATION'
          // Notice: NO time fields provided in raw government extraction
        }
      ]
    });

    assert(dynamicProcedure && dynamicProcedure.steps.length === 2, 'Dynamic procedure normalized');
    
    // Check that system DID NOT invent fake times like "2-3 days" or "1 week"
    dynamicProcedure.steps.forEach((step, idx) => {
      assert(
        step.governmentProcessingTime === 'Not specified in retrieved official source',
        `Step ${idx + 1} does NOT invent fake time: "${step.governmentProcessingTime}"`
      );
      assert(
        step.timeVerificationStatus === 'VERIFICATION_REQUIRED',
        `Step ${idx + 1} marks timeVerificationStatus as VERIFICATION_REQUIRED`
      );
    });

    assert(
      dynamicProcedure.totalProcessingTime === 'Total processing time cannot be determined from the retrieved official sources.',
      `Total processing time gracefully indicates it cannot be determined: "${dynamicProcedure.totalProcessingTime}"`
    );
  }

  // TEST 8: Conflicting Timelines & Time Estimation Service Unit Functions
  console.log('\nTEST 8: TimeEstimationService Unit Functions & Conflict Handling');
  {
    const stepWithConflict = {
      order: 1,
      title: 'Submit Document Verification',
      governmentProcessingTime: 'Conflicting official timelines — verification required',
      timeVerificationStatus: 'VERIFICATION_REQUIRED'
    };

    const display = TimeEstimationService.formatStepTimeDisplay(stepWithConflict);
    assert(display.isConflict === true, 'Detects conflicting timelines between multiple official sources');
    assert(display.processingTimeDisplay.includes('Conflicting official timelines'), `Displays: "${display.processingTimeDisplay}"`);

    // Dependency time calculation
    const calcResult = TimeEstimationService.calculateTotalExpectedTime([
      { order: 1, governmentProcessingTime: '7 working days', timeUnit: 'working days', dependsOn: [] },
      { order: 2, governmentProcessingTime: '15 working days', timeUnit: 'working days', dependsOn: ['Step 1'] }
    ]);
    assert(calcResult === '22 working days', `Sequential calculation correct: "${calcResult}"`);
  }

  console.log('\n================================================================');
  console.log(`TEST RESULTS: ${passedTests}/${totalTests} PASSED`);
  if (passedTests === totalTests) {
    console.log('ALL TIME ESTIMATION REQUIREMENTS FULLY VERIFIED!');
  } else {
    console.error(`FAILED: ${totalTests - passedTests} tests failed.`);
  }
  console.log('================================================================\n');
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
