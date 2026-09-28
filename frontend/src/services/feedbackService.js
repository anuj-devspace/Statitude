import apiClient from '../api/client';

const STORAGE_KEY = 'statitude_feedback_history';

export const feedbackService = {
  async submitFeedback(feedbackData) {
    try {
      const response = await apiClient.post('/feedback', feedbackData);
      return response.data;
    } catch (err) {
      console.warn('Backend feedback endpoint offline, saving feedback locally.', err.message);
      
      const newEntry = {
        _id: `feedback-${Date.now()}`,
        ...feedbackData,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const existing = this.getLocalFeedback();
      existing.unshift(newEntry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

      return newEntry;
    }
  },

  async listFeedback(params = {}) {
    try {
      const response = await apiClient.get('/admin/feedback', { params });
      return response.data;
    } catch (err) {
      console.warn('Backend admin feedback offline, returning local feedback list.', err.message);
      const local = this.getLocalFeedback();
      return {
        total: local.length,
        page: 1,
        pages: 1,
        data: local
      };
    }
  },

  async updateFeedbackStatus(id, status) {
    try {
      const response = await apiClient.patch(`/admin/feedback/${id}`, { status });
      return response.data;
    } catch (err) {
      console.warn('Backend admin feedback status update offline, updating locally.', err.message);
      const local = this.getLocalFeedback();
      const updated = local.map((f) => (f._id === id ? { ...f, status } : f));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { _id: id, status };
    }
  },

  getLocalFeedback() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [
        {
          _id: "fb-101",
          taskId: "667a00010000000000000001",
          stepId: "pmc-biz-3",
          rating: 5,
          comment: "PMC Shivajinagar License counter was clear and token queue took only 25 minutes.",
          flaggedOutdated: false,
          status: "reviewed",
          createdAt: "2026-09-26T14:20:00Z"
        },
        {
          _id: "fb-102",
          taskId: "667a00010000000000000003",
          stepId: "bmc-gum-3",
          rating: 4,
          comment: "Inspector asked for property tax receipt along with rent agreement.",
          flaggedOutdated: false,
          status: "pending",
          createdAt: "2026-09-27T09:15:00Z"
        }
      ];
    } catch {
      return [];
    }
  }
};

export default feedbackService;
