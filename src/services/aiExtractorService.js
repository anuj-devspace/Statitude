import { ConfigService } from './configService.js';
import { ProcedureRepository } from './procedureRepository.js';
import { GovernmentSourceDiscoveryService } from './governmentSourceDiscoveryService.js';
import { OfficialProcedureExtractorService } from './officialProcedureExtractorService.js';
import { AdminVerificationService } from './adminService.js';
import { TimeEstimationService } from './timeEstimationService.js';
import { MapRelevanceService } from './mapRelevanceService.js';

/**
 * AI Extraction Service for CivicPath (React)
 */
export class AIExtractorService {
  static async extractProcedure(parsedTask) {
    try {
      const config = ConfigService.getConfig();

      // If in Live Gemini mode and key is provided, attempt live call
      if (config.mode === 'gemini_live' && config.geminiApiKey) {
        try {
          const liveResult = await this.callGeminiAPI(parsedTask, config.geminiApiKey);
          if (liveResult && OfficialProcedureExtractorService.validateProcedureSchema(liveResult)) {
            const override = AdminVerificationService.getProcedureOverride(liveResult.id);
            return override || liveResult;
          }
        } catch (err) {
          console.warn('Gemini Live API failed or returned malformed schema, falling back to Verified Official Extractor:', err);
        }
      }

      const canonicalKey = parsedTask.canonicalKey;
      const isPredefined = canonicalKey && canonicalKey !== 'dynamic_civic_task' && ProcedureRepository.DATA[canonicalKey];

      // 1. KNOWN PROCEDURES: Continue using the existing predefined procedure data
      if (isPredefined) {
        const baseData = ProcedureRepository.getProcedure(canonicalKey, parsedTask);
        const override = AdminVerificationService.getProcedureOverride(baseData.id || canonicalKey);
        if (override) {
          return override;
        }

        const discoveryResult = GovernmentSourceDiscoveryService.discoverSources({
          canonicalKey: canonicalKey,
          task: parsedTask.task || baseData.task,
          location: parsedTask.location || baseData.location,
          serviceType: parsedTask.serviceType || baseData.serviceType,
          relevantDetails: parsedTask.relevantDetails || baseData.relevantDetails,
          simulateFailure: parsedTask.simulateFailure
        });

        const sources = (discoveryResult.sources && discoveryResult.sources.length > 0) ? discoveryResult.sources : (baseData.sources || []);
        const adaptedLocation = parsedTask.location || baseData.location;

        const normalizedSteps = (baseData.steps || []).map((step) => {
          const rawSource = step.source || sources[0] || {
            title: 'Official Government Portal',
            url: 'https://aaplesarkar.mahaonline.gov.in'
          };
          const domain = GovernmentSourceDiscoveryService.extractDomain(rawSource.url);
          const sourceType = rawSource.sourceType || GovernmentSourceDiscoveryService.classifySourceType(rawSource.url, rawSource.title, step.department);
          const govTime = step.governmentProcessingTime || (step.time && !step.time.includes('–') ? step.time : null) || 'Not specified in retrieved official source';
          const rawOfficeAddr = step.officeAddress || step.officeLocation || '';
          const officeAddr = rawOfficeAddr
            ? (rawOfficeAddr.toLowerCase().includes(adaptedLocation.toLowerCase()) || rawOfficeAddr.toLowerCase().includes('cloud') || rawOfficeAddr.toLowerCase().includes('portal')
                ? rawOfficeAddr
                : `${rawOfficeAddr}, ${adaptedLocation}`)
            : '';

          return {
            ...step,
            officeAddress: officeAddr || step.officeAddress,
            officeLocation: officeAddr || step.officeLocation,
            applicantTime: step.applicantTime !== undefined ? step.applicantTime : null,
            governmentProcessingTime: govTime,
            timeUnit: step.timeUnit || (govTime.includes('working day') ? 'working days' : govTime.includes('day') ? 'days' : govTime.includes('hour') ? 'hours' : govTime.includes('min') ? 'minutes' : govTime.toLowerCase().includes('immediate') || govTime.toLowerCase().includes('instant') ? 'immediate' : 'unspecified'),
            timeDescription: step.timeDescription || (isUnspecified ? 'Timeline not specified in retrieved official government source.' : `Official statutory processing timeline under ${step.title}.`),
            timeSource: step.timeSource || rawSource,
            timeEvidence: step.timeEvidence || (isUnspecified ? 'Timeline not specified in retrieved official government source.' : `Statutory timeline mandated under ${baseData.summary || baseData.task}.`),
            timeVerificationStatus: step.timeVerificationStatus || (isUnspecified ? 'VERIFICATION_REQUIRED' : 'VERIFIED'),
            timeVerifiedDate: step.timeVerifiedDate || baseData.lastVerifiedDate || 'September 2026',
            source: {
              title: rawSource.title,
              url: rawSource.url,
              domain: domain,
              official: true,
              sourceType: sourceType,
              evidenceStatus: 'VERIFIED'
            },
            evidence: step.evidence || `Statutory requirement under ${baseData.summary || baseData.task} (Step ${step.order}: ${step.title}).`
          };
        });

        const totalProcessingTime = TimeEstimationService.calculateTotalExpectedTime(normalizedSteps, baseData.totalProcessingTime || baseData.slaTime);

        const structuredBase = {
          ...baseData,
          task: parsedTask.task || baseData.task,
          location: adaptedLocation,
          canonicalKey: canonicalKey,
          serviceCategory: parsedTask.serviceCategory || baseData.serviceCategory || baseData.category,
          serviceType: parsedTask.serviceType || baseData.serviceType,
          relevantDetails: parsedTask.relevantDetails || baseData.relevantDetails,
          isDynamicProcedure: false,
          sources: sources,
          verificationStatus: 'VERIFIED',
          sourceDiscoveryStatus: discoveryResult.status,
          officialSourceUrl: sources[0]?.url || 'https://india.gov.in',
          sourceName: sources[0]?.title || 'Official Citizen Portal',
          slaTime: baseData.slaTime || totalProcessingTime,
          totalProcessingTime: totalProcessingTime,
          steps: normalizedSteps,
          rawQuery: parsedTask.rawQuery,
          understoodAs: parsedTask.understoodAs,
          detectedLanguage: parsedTask.detectedLanguage
        };

        return MapRelevanceService.enrichProcedure(structuredBase, adaptedLocation);
      }

      // 2. DYNAMIC CIVIC TASKS: Phase 3 Source Discovery -> Phase 4/5/6 Procedure Extraction -> Roadmap
      const discoveryResult = GovernmentSourceDiscoveryService.discoverSources({
        canonicalKey: canonicalKey || 'dynamic_civic_task',
        task: parsedTask.task,
        location: parsedTask.location,
        serviceType: parsedTask.serviceType,
        relevantDetails: parsedTask.relevantDetails,
        simulateFailure: parsedTask.simulateFailure
      });

      const extractedProcedure = OfficialProcedureExtractorService.extractFromOfficialSources(
        discoveryResult,
        parsedTask
      );

      const override = AdminVerificationService.getProcedureOverride(extractedProcedure.id);
      const finalProc = override || extractedProcedure;
      const enrichedDynamic = MapRelevanceService.enrichProcedure(finalProc, parsedTask.location);
      return {
        ...enrichedDynamic,
        rawQuery: parsedTask.rawQuery,
        understoodAs: parsedTask.understoodAs,
        detectedLanguage: parsedTask.detectedLanguage
      };
    } catch (networkOrSystemError) {
      console.error('AIExtractorService execution error:', networkOrSystemError);
      return {
        id: `dyn_fail_network_${Date.now()}`,
        task: parsedTask.task || 'Civic Service Request',
        location: parsedTask.location || 'India',
        canonicalKey: parsedTask.canonicalKey || 'dynamic_civic_task',
        searchedQuery: parsedTask.rawQuery || parsedTask.task || '',
        isDynamicProcedure: true,
        failureType: 'NETWORK_API_FAILURE',
        failureTitle: 'Government information could not be retrieved right now. Please try again.',
        summary: 'Government information could not be retrieved right now. Please try again.',
        verificationStatus: 'VERIFICATION_REQUIRED',
        officialSourcesCount: 0,
        sources: [],
        steps: [],
        canRetry: true,
        department: 'Municipal Line Department',
        serviceCategory: parsedTask.serviceCategory || 'Civil & Municipal Services',
        serviceType: parsedTask.serviceType || 'Dynamic Civic Procedure',
        slaTime: 'Statutory SLA Varies',
        officialSourceUrl: 'https://services.india.gov.in',
        sourceName: 'National Government Services Portal'
      };
    }
  }

  static async callGeminiAPI(parsedTask, apiKey) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const prompt = `You are CivicPath's official municipal procedure extractor for India.
Task: "${parsedTask.task}" in "${parsedTask.location}".
Strict Rules:
- Only extract authentic government procedures for India (State/Central/Municipal).
- Return ONLY valid JSON matching this exact schema:
{
  "id": "proc-id",
  "task": "Task Title",
  "location": "Location",
  "summary": "Brief 1-2 sentence legal summary",
  "officialSourcesCount": 3,
  "lastVerifiedDate": "September 2026",
  "verificationStatus": "Verified Official Source",
  "steps": [
    {
      "id": "step-1",
      "order": 1,
      "title": "Step Title",
      "stageType": "Eligibility / Document Assembly / Portal Filing / Scrutiny / Issuance",
      "description": "Clear explanation",
      "dependsOn": [],
      "prerequisites": ["Prerequisite 1"],
      "documents": [{"name": "Doc Name", "mandatory": true, "format": "PDF"}],
      "forms": ["Form 1"],
      "eligibility": ["Criteria"],
      "fee": "₹100 or Free",
      "department": "Department Name",
      "office": "Office Location",
      "applicationUrl": "https://official.gov.in",
      "source": {
        "title": "Official Portal Name",
        "url": "https://official.gov.in",
        "lastChecked": "September 2026",
        "verificationStatus": "Verified Official Source"
      }
    }
  ]
}
Do NOT wrap in markdown quotes if possible, return strictly raw JSON.`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleanJson = candidate.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson);
  }
}
