import { create } from 'zustand';
import type { User, LoginPayload, RegisterPayload } from '../types';
import { api } from '../lib/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  setUserMunicipality: (municipality: string) => void;
}

// Restore saved user state from localStorage if present
const savedToken = localStorage.getItem('statitude_token');
const savedUserStr = localStorage.getItem('statitude_user');
let initialUser: User | null = null;
if (savedUserStr) {
  try {
    initialUser = JSON.parse(savedUserStr);
  } catch (e) {
    console.error('Failed to parse saved user', e);
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: initialUser,
  token: savedToken,
  isAuthenticated: !!savedToken && !!initialUser,
  isLoading: false,
  error: null,

  login: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.login(payload);
      localStorage.setItem('statitude_token', res.token);
      localStorage.setItem('statitude_user', JSON.stringify(res.user));
      set({
        user: res.user,
        token: res.token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err: any) {
      set({ error: err.message || 'Login failed', isLoading: false });
      throw err;
    }
  },

  register: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.register(payload);
      localStorage.setItem('statitude_token', res.token);
      localStorage.setItem('statitude_user', JSON.stringify(res.user));
      set({
        user: res.user,
        token: res.token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err: any) {
      set({ error: err.message || 'Registration failed', isLoading: false });
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem('statitude_token');
    localStorage.removeItem('statitude_user');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),

  setUserMunicipality: (municipality) => {
    const currentUser = get().user;
    if (currentUser) {
      const updated = { ...currentUser, municipality };
      localStorage.setItem('statitude_user', JSON.stringify(updated));
      set({ user: updated });
    }
  },
}));
