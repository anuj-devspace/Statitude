import { API_BASE } from './utils';
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  CivicTask,
  MunicipalityInfo,
  SearchResponse,
  UserProgress,
  FeedbackPayload,
  MultiTaskRoute,
  TaskRoute,
  ChatResponse,
} from '../types';

/**
 * Helper to execute fetch requests with auth headers and standard error handling
 */
async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('statitude_token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.error || `HTTP error ${response.status}`);
  }

  return data as T;
}

export const api = {
  // ── Auth ──────────────────────────────────────────────
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    return fetchApi<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    return fetchApi<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // ── Municipalities & Tasks ───────────────────────────
  async getMunicipalities(): Promise<MunicipalityInfo[]> {
    return fetchApi<MunicipalityInfo[]>('/tasks/meta/municipalities');
  },

  async getAllTasks(municipality?: string): Promise<CivicTask[]> {
    const query = municipality ? `?municipality=${encodeURIComponent(municipality)}` : '';
    return fetchApi<CivicTask[]>(`/tasks${query}`);
  },

  async getTaskById(id: string): Promise<CivicTask> {
    return fetchApi<CivicTask>(`/tasks/${id}`);
  },

  async searchTasks(q: string, municipality?: string): Promise<SearchResponse | CivicTask[]> {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (municipality && municipality !== 'ALL') params.set('municipality', municipality);
    params.set('split', 'true');
    return fetchApi<SearchResponse>(`/tasks/search?${params.toString()}`);
  },

  async getRecommendations(q: string, municipality?: string): Promise<SearchResponse> {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (municipality && municipality !== 'ALL') params.set('municipality', municipality);
    return fetchApi<SearchResponse>(`/tasks/recommendations?${params.toString()}`);
  },

  async getTaskMapRoute(taskId: string): Promise<TaskRoute> {
    return fetchApi<TaskRoute>(`/tasks/${taskId}/map`);
  },

  async getMultiTaskRoute(municipality?: string, taskIds?: string[]): Promise<MultiTaskRoute> {
    const params = new URLSearchParams();
    if (municipality) params.set('municipality', municipality);
    if (taskIds && taskIds.length > 0) params.set('taskIds', taskIds.join(','));
    return fetchApi<MultiTaskRoute>(`/tasks/meta/route?${params.toString()}`);
  },

  // ── User Progress ─────────────────────────────────────
  async getUserProgress(taskId: string): Promise<UserProgress> {
    return fetchApi<UserProgress>(`/progress/${taskId}`);
  },

  async markStepComplete(taskId: string, stepId: string): Promise<UserProgress> {
    return fetchApi<UserProgress>(`/progress/${taskId}`, {
      method: 'POST',
      body: JSON.stringify({ stepId }),
    });
  },

  async uploadProof(taskId: string, stepId: string, file: File): Promise<{ message: string; proofDocUrl: string; progress: UserProgress }> {
    const token = localStorage.getItem('statitude_token');
    const formData = new FormData();
    formData.append('proof', file);

    const response = await fetch(`${API_BASE}/progress/${taskId}/steps/${stepId}/upload`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || data.message || 'Failed to upload proof document');
    }
    return data;
  },

  // ── Feedback ──────────────────────────────────────────
  async submitFeedback(payload: FeedbackPayload): Promise<{ message: string }> {
    return fetchApi<{ message: string }>('/feedback', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // ── CivicBot AI Chat ──────────────────────────────────
  async sendChatMessage(message: string, taskId?: string, stepId?: string, history?: Array<{ role: 'user' | 'assistant'; content: string }>): Promise<ChatResponse> {
    return fetchApi<ChatResponse>('/chat', {
      method: 'POST',
      body: JSON.stringify({ message, taskId, stepId, history }),
    });
  },
};
