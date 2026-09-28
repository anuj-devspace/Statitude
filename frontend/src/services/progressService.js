import apiClient from '../api/client';

const STORAGE_PREFIX = 'statitude_progress_';

export const progressService = {
  async getProgress(taskId) {
    try {
      const response = await apiClient.get(`/progress/${taskId}`);
      if (response.data) {
        return response.data;
      }
      throw new Error('No progress record');
    } catch (err) {
      // Local fallback from localStorage
      const localData = localStorage.getItem(`${STORAGE_PREFIX}${taskId}`);
      if (localData) {
        try {
          return JSON.parse(localData);
        } catch {
          // ignore
        }
      }
      return {
        taskId,
        completedSteps: [],
        startedAt: null
      };
    }
  },

  async updateProgress(taskId, stepId) {
    try {
      const response = await apiClient.post(`/progress/${taskId}`, { stepId });
      if (response.data) {
        localStorage.setItem(`${STORAGE_PREFIX}${taskId}`, JSON.stringify(response.data));
        return response.data;
      }
      throw new Error('Failed to update progress on backend');
    } catch (err) {
      console.warn('Backend updateProgress offline, persisting locally.', err.message);
      
      const local = await this.getProgress(taskId);
      const existing = local.completedSteps || [];
      
      const already = existing.some((s) => s.stepId === stepId);
      let updatedSteps;
      if (already) {
        // Toggle/remove step from completed list
        updatedSteps = existing.filter((s) => s.stepId !== stepId);
      } else {
        updatedSteps = [
          ...existing,
          {
            stepId,
            completedAt: new Date().toISOString(),
            proofDocUrl: ''
          }
        ];
      }

      const updatedProgress = {
        taskId,
        completedSteps: updatedSteps,
        startedAt: local.startedAt || new Date().toISOString()
      };

      localStorage.setItem(`${STORAGE_PREFIX}${taskId}`, JSON.stringify(updatedProgress));
      return updatedProgress;
    }
  },

  async uploadProof(taskId, stepId, file) {
    // 1. Client side validation: Max 5MB, JPEG/PNG/PDF
    if (!file) throw new Error('No file selected');
    
    const maxSizeBytes = 5 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      throw new Error('File exceeds maximum allowed size of 5 MB.');
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Invalid file format. Only JPEG, PNG, WebP, and PDF are accepted.');
    }

    try {
      const formData = new FormData();
      formData.append('proof', file);

      const response = await apiClient.post(
        `/progress/${taskId}/steps/${stepId}/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } catch (err) {
      console.warn('Backend proof upload offline, saving local mock preview.', err.message);
      
      // Create local object URL for instant preview
      const previewUrl = URL.createObjectURL(file);
      const local = await this.getProgress(taskId);
      
      const stepIndex = (local.completedSteps || []).findIndex((s) => s.stepId === stepId);
      let updatedSteps = [...(local.completedSteps || [])];

      if (stepIndex >= 0) {
        updatedSteps[stepIndex] = {
          ...updatedSteps[stepIndex],
          proofDocUrl: previewUrl,
          fileName: file.name
        };
      } else {
        updatedSteps.push({
          stepId,
          completedAt: new Date().toISOString(),
          proofDocUrl: previewUrl,
          fileName: file.name
        });
      }

      const updated = {
        ...local,
        completedSteps: updatedSteps
      };
      localStorage.setItem(`${STORAGE_PREFIX}${taskId}`, JSON.stringify(updated));

      return {
        message: 'Proof recorded locally',
        proofDocUrl: previewUrl,
        progress: updated
      };
    }
  },

  async resetProgress(taskId) {
    localStorage.removeItem(`${STORAGE_PREFIX}${taskId}`);
    return { taskId, completedSteps: [], startedAt: null };
  }
};

export default progressService;
