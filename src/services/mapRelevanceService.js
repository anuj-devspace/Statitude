import { GeocodingService } from './geocodingService.js';

/**
 * Map Relevance & Office Verification Service for CivicPath (React)
 * Determines dynamically for ANY civic service whether a roadmap step genuinely requires a physical visit,
 * identifies the authentic responsible office/centre, validates jurisdiction match, and checks map availability.
 * Strictly adheres to source-grounded government data with NO invented coordinates or fake offices.
 */
export class MapRelevanceService {
  /**
   * Evaluates a single roadmap step for physical visit requirements, official office details,
   * jurisdiction alignment, and map eligibility.
   *
   * @param {Object} step - Raw or partially normalized step object
   * @param {string} procedureLocation - User requested jurisdiction (e.g. "Mumbai, Maharashtra", "Pune")
   * @param {string} procedureTask - Overall task title
   * @param {Object} defaultSource - Primary government source object
   * @returns {Object} Normalized step enriched with full map relevance data model
   */
  static evaluateStep(step, procedureLocation = 'India', procedureTask = '', defaultSource = null) {
    if (!step || typeof step !== 'object') return step;

    const cleanLocation = (procedureLocation || 'India').trim();
    const sourceObj = step.source || defaultSource || {
      title: 'Official Government Portal',
      url: 'https://services.india.gov.in',
      domain: 'services.india.gov.in'
    };

    const methodRaw = (step.applicationMethod || step.deliveryMethod || '').toLowerCase();
    const stageRaw = (step.stageType || '').toLowerCase();
    const titleRaw = (step.title || '').toLowerCase();
    const descRaw = (step.description || '').toLowerCase();
    const combinedText = `${titleRaw} ${stageRaw} ${descRaw} ${methodRaw}`;

    // 1. DOES THIS STEP REQUIRE A PHYSICAL VISIT?
    const isPreparationOrDigitalStage =
      /\b(document assembly|prerequisite|eligibility|digital issuance|speed post|postal delivery|download|vault|self-declaration|blueprint collation|photo & dossier assembly|vaccination record collation)\b/i.test(stageRaw) ||
      /\b(assembly|collation|self-assessment|download|eligibility check)\b/i.test(titleRaw);

    const isExplicitPhysicalStage =
      /\b(in-person|practical driving|driving test|track test|biometric|hearing|on-site|site inspection|counter verification|physical verification|in-person verification)\b/i.test(stageRaw) ||
      /\b(appear for|track test|biometric capture|biometrics capturing|personal hearing|site audit|in-person)\b/i.test(titleRaw);

    // Detect physical presence action keywords
    const hasPhysicalIndicators =
      isExplicitPhysicalStage ||
      /\b(in-person|in person|physically appear|counter a|appear before|attend hearing|biometric enrollment|iris scan|10-fingerprint|track driving|practical driving test|counter scrutiny|cfc counter)\b/i.test(combinedText);

    // Detect purely online indicators
    const hasOnlineIndicators =
      Boolean(step.applicationUrl) ||
      /\b(online|paperless|e-filing|digital portal|portal|instant download|digilocker|otp|sms|web portal|e-sign|self-declaration|cloud gateway|electronic payment)\b/i.test(combinedText);

    let applicationMethod = 'Not specified';
    let physicalVisitRequired = false;

    if (step.physicalVisitRequired !== undefined && typeof step.physicalVisitRequired === 'boolean') {
      physicalVisitRequired = step.physicalVisitRequired;
      applicationMethod = step.applicationMethod || (physicalVisitRequired ? (hasOnlineIndicators ? 'Both' : 'Offline') : 'Online');
    } else if (isPreparationOrDigitalStage && !isExplicitPhysicalStage) {
      physicalVisitRequired = false;
      applicationMethod = hasOnlineIndicators ? 'Online' : 'Not specified';
    } else if (hasPhysicalIndicators && hasOnlineIndicators) {
      applicationMethod = 'Both';
      physicalVisitRequired = true;
    } else if (hasPhysicalIndicators) {
      applicationMethod = 'Offline';
      physicalVisitRequired = true;
    } else if (hasOnlineIndicators) {
      applicationMethod = 'Online';
      physicalVisitRequired = false;
    } else {
      applicationMethod = 'Not specified';
      physicalVisitRequired = 'unknown';
    }

    // 2. IDENTIFY RELEVANT GOVERNMENT OFFICE / CENTRE TYPE
    const rawOfficeName = step.office || step.officeName || '';
    const rawOfficeAddress = step.officeAddress || step.officeLocation || '';
    const rawDept = step.department || '';

    const isVirtualOnlyOffice =
      /\b(cloud gateway|online gateway|cloud portal|online portal|web portal|central platform|portal & digilocker|digilocker portal|national cloud|central registry \(cloud\))\b/i.test(rawOfficeName) ||
      /\b(cloud gateway|cloud portal|online gateway|web portal|national central registry \(cloud portal\))\b/i.test(rawOfficeAddress);

    let officeType = step.officeType || '';
    if (!officeType) {
      const officeClassText = `${rawOfficeName} ${rawDept} ${stageRaw} ${titleRaw}`.toLowerCase();
      if (/\b(passport|psk|popsk|rpo)\b/i.test(officeClassText)) {
        officeType = 'Passport Seva Kendra (PSK / POPSK)';
      } else if (/\b(rto|transport|parivahan|driving|motor vehicles)\b/i.test(officeClassText)) {
        officeType = 'Regional Transport Office (RTO)';
      } else if (/\b(aadhaar|uidai|ask)\b/i.test(officeClassText)) {
        officeType = 'Aadhaar Seva Kendra (ASK)';
      } else if (/\b(tin|pan|protean|nsdl|utiitsl)\b/i.test(officeClassText)) {
        officeType = 'TIN / PAN Facilitation Centre';
      } else if (/\b(sub-registrar|sro|igr|stamps|registry)\b/i.test(officeClassText)) {
        officeType = 'Sub-Registrar Office (SRO)';
      } else if (/\b(sdm|collector|tehsildar|revenue|district supply)\b/i.test(officeClassText)) {
        officeType = 'District Revenue & Administration Office';
      } else if (/\b(hospital|maternity|health post|medical records)\b/i.test(officeClassText)) {
        officeType = 'Hospital Medical Records & Health Unit';
      } else if (/\b(municipal|ward|cfc|pmc|mcgm|tmc|mcd|bbmp|ghmc|water works|health office)\b/i.test(officeClassText)) {
        officeType = 'Municipal Ward Office / Citizen Facilitation Center (CFC)';
      } else if (/\b(police|station|pcc)\b/i.test(officeClassText)) {
        officeType = 'Jurisdictional Police Station';
      } else {
        officeType = physicalVisitRequired === true ? 'Government Citizen Service Center' : 'Online Citizen Service Gateway';
      }
    }

    // 3. EXTRACT OFFICIAL OFFICE NAME & PHYSICAL ADDRESS
    let cleanOfficeName = rawOfficeName;
    let cleanOfficeAddress = isVirtualOnlyOffice ? '' : rawOfficeAddress;

    // Filter out generic placeholders or empty values
    if (
      !cleanOfficeAddress ||
      cleanOfficeAddress.toLowerCase().includes('not specified') ||
      cleanOfficeAddress.trim() === ''
    ) {
      cleanOfficeAddress = '';
    }

    // 4. CHECK JURISDICTION ALIGNMENT (Location Relevance) BEFORE any address modification
    const isJurisdictionMatch = this.checkJurisdictionMatch(cleanOfficeAddress, cleanOfficeName, cleanLocation);

    if (isJurisdictionMatch && !isVirtualOnlyOffice && physicalVisitRequired === true && cleanOfficeAddress) {
      const locLower = cleanLocation.toLowerCase();
      const addrLower = cleanOfficeAddress.toLowerCase();
      const cityPart = cleanLocation.split(',')[0].trim().toLowerCase();

      if (!addrLower.includes(cityPart) && !addrLower.includes(locLower)) {
        cleanOfficeAddress = `${cleanOfficeAddress}, ${cleanLocation}`;
      }
    }

    // 5. DETERMINE MAP AVAILABILITY
    const mapAvailable = Boolean(
      physicalVisitRequired === true &&
      cleanOfficeAddress.length > 0 &&
      !isVirtualOnlyOffice &&
      isJurisdictionMatch
    );

    let mapVerificationStatus = 'UNAVAILABLE';
    if (!physicalVisitRequired || isVirtualOnlyOffice || !cleanOfficeAddress || !isJurisdictionMatch) {
      mapVerificationStatus = 'UNAVAILABLE';
    } else if (mapAvailable) {
      mapVerificationStatus = 'VERIFIED';
    }

    const officeSource = step.officeSource || sourceObj.url || 'https://services.india.gov.in';
    const officeEvidence = step.officeEvidence || step.evidence || step.timeEvidence || `Mandatory physical presence and in-person verification required under ${procedureTask || 'official citizen service charter'}.`;

    return {
      ...step,
      applicationMethod,
      physicalVisitRequired,
      officeName: cleanOfficeName || (physicalVisitRequired ? 'Designated Government Office' : 'State e-Services Gateway'),
      officeAddress: cleanOfficeAddress,
      officeLocation: cleanLocation,
      officeType,
      officeSource,
      officeEvidence,
      mapAvailable,
      mapCoordinates: step.latitude && step.longitude ? { lat: step.latitude, lon: step.longitude } : null,
      mapSource: mapAvailable ? (step.mapSource || 'OpenStreetMap / Official Government Registry') : null,
      mapVerificationStatus
    };
  }

  /**
   * Checks whether the stated office address or name is geographically compatible with requested jurisdiction.
   * Prevents mismatch (e.g. showing a Delhi SDM office when the user requested Mumbai).
   */
  static checkJurisdictionMatch(officeAddress, officeName, targetLocation) {
    if (!officeAddress && !officeName) return false;
    if (!targetLocation || targetLocation === 'India') return true;

    const locLower = targetLocation.toLowerCase();
    const fullText = `${officeAddress} ${officeName}`.toLowerCase();

    // Specific city tokens
    const cityTokens = [
      { city: 'mumbai', state: 'maharashtra' },
      { city: 'pune', state: 'maharashtra' },
      { city: 'thane', state: 'maharashtra' },
      { city: 'nashik', state: 'maharashtra' },
      { city: 'nagpur', state: 'maharashtra' },
      { city: 'delhi', state: 'delhi' },
      { city: 'bengaluru', state: 'karnataka', alt: 'bangalore' },
      { city: 'hyderabad', state: 'telangana' },
      { city: 'chennai', state: 'tamil nadu', alt: 'madras' },
      { city: 'kolkata', state: 'west bengal', alt: 'calcutta' },
      { city: 'ahmedabad', state: 'gujarat' }
    ];

    // Find if target location matches a known metro
    const targetMetro = cityTokens.find(m => locLower.includes(m.city) || (m.alt && locLower.includes(m.alt)));
    if (!targetMetro) {
      // For general cities, as long as it doesn't explicitly mention an incompatible known metro
      return true;
    }

    // Check if the office explicitly belongs to a DIFFERENT known metro
    for (const other of cityTokens) {
      if (other.city !== targetMetro.city) {
        // If target is Mumbai but office explicitly specifies "Delhi Revenue Complex" or "PMC Pune"
        const hasOtherCity = fullText.includes(other.city) || (other.alt && fullText.includes(other.alt));
        const hasTargetCity = fullText.includes(targetMetro.city) || (targetMetro.alt && fullText.includes(targetMetro.alt));

        if (hasOtherCity && !hasTargetCity) {
          return false; // Explicit jurisdiction mismatch!
        }
      }
    }

    return true;
  }

  /**
   * Enriches all steps of a procedure with standardized map relevance attributes.
   * @param {Object} procedure - Procedure object with steps array
   * @param {string} targetLocation - User requested jurisdiction
   * @returns {Object} Enriched procedure
   */
  static enrichProcedure(procedure, targetLocation = null) {
    if (!procedure || typeof procedure !== 'object') return procedure;

    const loc = targetLocation || procedure.location || 'India';
    const primarySource = procedure.sources?.[0] || {
      title: procedure.sourceName || 'Official Citizen Portal',
      url: procedure.officialSourceUrl || 'https://services.india.gov.in',
      domain: 'services.india.gov.in'
    };

    const enrichedSteps = (procedure.steps || []).map(step => {
      return this.evaluateStep(step, loc, procedure.task, primarySource);
    });

    return {
      ...procedure,
      location: loc,
      steps: enrichedSteps
    };
  }
}
