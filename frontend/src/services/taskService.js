import apiClient from '../api/client';
import { MOCK_MUNICIPALITIES } from '../data/mockMunicipalities';
import { MOCK_TASKS } from '../data/mockTasks';

// Natural language dictionary for smart query resolution
const SYNONYM_MAP = {
  baby: 'birth certificate',
  child: 'birth certificate',
  janam: 'birth certificate',
  born: 'birth certificate',
  dukan: 'gumasta shop act',
  store: 'gumasta shop act',
  shop: 'gumasta shop act',
  business: 'business trade license',
  gumasta: 'gumasta license',
  flight: 'passport',
  abroad: 'passport',
  travel: 'passport',
  visa: 'passport',
  foreign: 'passport',
  trade: 'trade license',
  factory: 'trade license',
  commercial: 'commercial establishment'
};

export const taskService = {
  async getMunicipalities() {
    try {
      const response = await apiClient.get('/tasks/meta/municipalities');
      if (Array.isArray(response.data) && response.data.length > 0) {
        // Merge extra metadata (tagline, popularServices) if available
        return response.data.map((m) => {
          const mock = MOCK_MUNICIPALITIES.find((item) => item.code === m.code);
          return {
            ...mock,
            ...m,
          };
        });
      }
      return MOCK_MUNICIPALITIES;
    } catch (err) {
      console.warn('Backend unavailable, using mock municipalities.', err.message);
      return MOCK_MUNICIPALITIES;
    }
  },

  async searchTasks(query = '', municipality = '') {
    try {
      const params = {};
      if (query.trim()) params.q = query.trim();
      if (municipality.trim()) params.municipality = municipality.trim();

      const response = await apiClient.get('/tasks/search', { params });
      if (Array.isArray(response.data)) {
        return response.data;
      }
      throw new Error('Invalid search response structure');
    } catch (err) {
      console.warn('Backend unavailable or search error, using mock search algorithm.', err.message);
      
      let tasks = [...MOCK_TASKS];

      // Filter by municipality if provided
      if (municipality && municipality !== 'ALL') {
        tasks = tasks.filter(
          (t) => t.municipality.toLowerCase() === municipality.toLowerCase()
        );
      }

      if (!query || query.trim() === '') {
        return tasks;
      }

      const q = query.toLowerCase().trim();
      const terms = q.split(/\s+/);

      // Expand terms using synonym map
      let expandedQuery = q;
      for (const [key, replacement] of Object.entries(SYNONYM_MAP)) {
        if (q.includes(key)) {
          expandedQuery += ` ${replacement}`;
        }
      }

      return tasks
        .map((task) => {
          let score = 0;
          let matchReason = '';

          const title = task.title.toLowerCase();
          const category = task.category.toLowerCase();
          const city = task.city.toLowerCase();
          const keywords = (task.keywords || []).map((k) => k.toLowerCase());

          // Direct title match
          if (title.includes(q)) {
            score += 10;
            matchReason = 'Exact keyword matched in official title';
          }

          // Keyword matches
          for (const kw of keywords) {
            if (kw.includes(q) || q.includes(kw)) {
              score += 6;
              if (!matchReason) matchReason = `Matched civic tag: "${kw}"`;
            }
          }

          // Synonym / expanded match
          for (const term of terms) {
            if (title.includes(term)) score += 3;
            if (keywords.some((k) => k.includes(term))) score += 2;
            if (category.includes(term)) score += 2;
            if (city.includes(term)) score += 1;
          }

          // Step title match
          task.steps.forEach((step) => {
            if (step.title.toLowerCase().includes(q)) {
              score += 2;
              if (!matchReason) matchReason = `Step procedure match: "${step.title}"`;
            }
          });

          return { ...task, _score: score, matchReason: matchReason || 'Recommended statutory procedure' };
        })
        .filter((t) => t._score > 0)
        .sort((a, b) => b._score - a._score);
    }
  },

  async getTaskById(id) {
    try {
      const response = await apiClient.get(`/tasks/${id}`);
      if (response.data && response.data._id) {
        return response.data;
      }
      throw new Error('Task not found on server');
    } catch (err) {
      console.warn(`Backend fetch failed for task ID ${id}, using mock fallback.`, err.message);
      const matched = MOCK_TASKS.find((t) => t._id === id || t.steps.some((s) => s.stepId === id));
      if (matched) return matched;
      // Default to first mock task if invalid ID
      return MOCK_TASKS[0];
    }
  },

  async createTask(taskData) {
    const response = await apiClient.post('/tasks', taskData);
    return response.data;
  },

  async updateTask(id, taskData) {
    const response = await apiClient.patch(`/tasks/${id}`, taskData);
    return response.data;
  }
};

export default taskService;
