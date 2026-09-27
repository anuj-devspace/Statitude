import { ProcedureRepository } from './procedureRepository.js';

/**
 * User Progress & Checklist Database Service (LocalStorage) for CivicPath (React)
 */
export class DatabaseProgressService {
  static PROGRESS_KEY = 'civicpath_user_progress';
  static ADMIN_AUDIT_KEY = 'civicpath_admin_audit';
  static _memoryStore = {};

  static _getItem(key) {
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(key);
      }
      return this._memoryStore[key] || null;
    } catch {
      return this._memoryStore[key] || null;
    }
  }

  static _setItem(key, value) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
      }
      this._memoryStore[key] = value;
    } catch {
      this._memoryStore[key] = value;
    }
  }

  static _removeItem(key) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(key);
      }
      delete this._memoryStore[key];
    } catch {
      delete this._memoryStore[key];
    }
  }

  static getProgress(procedureId) {
    try {
      const stored = this._getItem(this.PROGRESS_KEY);
      const all = stored ? JSON.parse(stored) : {};
      return all[procedureId] || { completedSteps: [], startedAt: new Date().toISOString() };
    } catch (e) {
      return { completedSteps: [], startedAt: new Date().toISOString() };
    }
  }

  static isStepUnlocked(procedure, stepIndex) {
    if (stepIndex === 0) return true;
    const procedureId = typeof procedure === 'string' ? procedure : procedure.id;
    const steps = (typeof procedure === 'object' && procedure.steps) ? procedure.steps : (ProcedureRepository.getProcedure(procedureId)?.steps || []);
    const progress = this.getProgress(procedureId);
    if (stepIndex > 0 && steps && steps[stepIndex - 1]) {
      return progress.completedSteps.includes(steps[stepIndex - 1].id);
    }
    return false;
  }

  static toggleStepComplete(procedure, stepId) {
    try {
      const procedureId = typeof procedure === 'string' ? procedure : procedure.id;
      const steps = (typeof procedure === 'object' && procedure.steps) ? procedure.steps : (ProcedureRepository.getProcedure(procedureId)?.steps || []);
      const stored = this._getItem(this.PROGRESS_KEY);
      const all = stored ? JSON.parse(stored) : {};
      const current = all[procedureId] || { completedSteps: [], startedAt: new Date().toISOString() };

      if (typeof procedure === 'object') {
        current.taskName = procedure.task;
        current.location = procedure.location;
        current.procedure = procedure;
      }
      
      const idx = current.completedSteps.indexOf(stepId);
      if (idx > -1) {
        // Unchecking step: remove this step and all subsequent steps from completedSteps
        if (steps && steps.length > 0) {
          const stepIdx = steps.findIndex(s => s.id === stepId);
          if (stepIdx > -1) {
            const subsequentIds = new Set(steps.slice(stepIdx).map(s => s.id));
            current.completedSteps = current.completedSteps.filter(id => !subsequentIds.has(id));
          } else {
            current.completedSteps.splice(idx, 1);
          }
        } else {
          current.completedSteps.splice(idx, 1);
        }
      } else {
        // Checking step: only allow if it is unlocked
        let canComplete = true;
        if (steps && steps.length > 0) {
          const stepIdx = steps.findIndex(s => s.id === stepId);
          if (stepIdx > 0) {
            canComplete = current.completedSteps.includes(steps[stepIdx - 1].id);
          }
        }
        if (canComplete && !current.completedSteps.includes(stepId)) {
          current.completedSteps.push(stepId);
        }
      }

      current.lastUpdated = new Date().toISOString();
      all[procedureId] = current;
      this._setItem(this.PROGRESS_KEY, JSON.stringify(all));
      return current;
    } catch (e) {
      return { completedSteps: [] };
    }
  }

  static isStepCompleted(procedureId, stepId) {
    const progress = this.getProgress(procedureId);
    return progress.completedSteps.includes(stepId);
  }

  static getAllActiveTasks() {
    try {
      const stored = this._getItem(this.PROGRESS_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      return {};
    }
  }

  static resetAllProgress() {
    this._removeItem(this.PROGRESS_KEY);
  }

  static getTotalCompletedCount() {
    const all = this.getAllActiveTasks();
    let totalCompleted = 0;
    Object.values(all).forEach(item => {
      totalCompleted += (item.completedSteps || []).length;
    });
    return totalCompleted;
  }
}
