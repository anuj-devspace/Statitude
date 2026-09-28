import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Attach Authorization Bearer Token on outgoing requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('statitude_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for unified error formatting
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // 401 Unauthorized handling
      if (error.response.status === 401 && !error.config.url.includes('/auth/login')) {
        // Token expired or invalid
        console.warn('Session expired or unauthorized. Token cleared.');
        localStorage.removeItem('statitude_token');
        localStorage.removeItem('statitude_user');
      }
      const message = error.response.data?.error || error.response.data?.message || 'Server error occurred';
      return Promise.reject(new Error(message));
    } else if (error.request) {
      return Promise.reject(new Error('Network connection failed. Backend might be offline.'));
    }
    return Promise.reject(error);
  }
);

export default apiClient;
