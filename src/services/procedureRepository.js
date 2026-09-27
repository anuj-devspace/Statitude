import { PROCEDURES_DATA } from '../data/proceduresData.js';

/**
 * Structured Procedure Repository for CivicPath (React)
 */
export class ProcedureRepository {
  static DATA = PROCEDURES_DATA;

  static getProcedure(canonicalKey, taskContext = null) {
    if (
      canonicalKey === 'dynamic_civic_task' ||
      (taskContext && taskContext.canonicalKey === 'dynamic_civic_task') ||
      (taskContext && taskContext.isDynamicProcedure) ||
      !this.DATA[canonicalKey]
    ) {
      const taskName = taskContext?.task || 'Dynamic Civic Task';
      const loc = taskContext?.location || 'Municipal Corporation';
      const serviceCategory = taskContext?.serviceCategory || 'Civil & Municipal Services';
      const serviceType = taskContext?.serviceType || 'Dynamic Civic Procedure';
      const relevantDetails = taskContext?.relevantDetails || [];
      return {
        id: 'dynamic_civic_task',
        task: taskName,
        location: loc,
        canonicalKey: 'dynamic_civic_task',
        isDynamicProcedure: true,
        serviceCategory: serviceCategory,
        serviceType: serviceType,
        relevantDetails: relevantDetails,
        summary: `Dynamic procedure discovery required for "${taskName}" in ${loc}. Verified official source extraction pending.`,
        officialSourcesCount: 0,
        lastVerifiedDate: 'Pending Verification',
        verificationStatus: 'Dynamic Task Identified',
        sources: [],
        steps: []
      };
    }
    return this.DATA[canonicalKey];
  }
}
