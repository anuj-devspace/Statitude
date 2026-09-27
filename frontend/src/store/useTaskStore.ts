import { create } from 'zustand';
import type { CivicTask, MunicipalityInfo, SearchResponse, UserProgress } from '../types';
import { api } from '../lib/api';
import type { Language } from '../lib/i18n';

interface TaskState {
  tasks: CivicTask[];
  selectedMunicipality: string; // 'ALL' | 'PMC' | 'BMC' | 'PCMC' | 'STATEWIDE'
  selectedCategory: string; // 'ALL' | category name
  selectedLanguage: Language;
  searchQuery: string;
  searchResults: SearchResponse | null;
  municipalities: MunicipalityInfo[];
  
  currentTask: CivicTask | null;
  userProgress: UserProgress | null;
  
  isLoadingTasks: boolean;
  isLoadingSearch: boolean;
  isLoadingTaskDetail: boolean;
  error: string | null;

  // Modals state
  isChatOpen: boolean;
  isFeedbackModalOpen: boolean;
  isProofUploadOpen: boolean;
  isRouteModalOpen: boolean;
  isAuthModalOpen: boolean;
  authModalTab: 'login' | 'register';
  activeStepForAction: string | null;

  // Actions
  setSelectedMunicipality: (muni: string) => void;
  setSelectedCategory: (cat: string) => void;
  setSelectedLanguage: (lang: Language) => void;
  setSearchQuery: (query: string) => void;
  fetchMunicipalities: () => Promise<void>;
  fetchTasks: () => Promise<void>;
  executeSearch: (q: string) => Promise<void>;
  fetchTaskDetail: (taskId: string) => Promise<void>;
  fetchUserProgress: (taskId: string) => Promise<void>;
  markStepCompleted: (taskId: string, stepId: string) => Promise<void>;

  toggleChat: (open?: boolean) => void;
  openFeedbackModal: (stepId?: string) => void;
  closeFeedbackModal: () => void;
  openProofUpload: (stepId: string) => void;
  closeProofUpload: () => void;
  openRouteModal: () => void;
  closeRouteModal: () => void;
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  selectedMunicipality: 'ALL',
  selectedCategory: 'ALL',
  selectedLanguage: 'English',
  searchQuery: '',
  searchResults: null,
  municipalities: [],
  currentTask: null,
  userProgress: null,
  isLoadingTasks: false,
  isLoadingSearch: false,
  isLoadingTaskDetail: false,
  error: null,

  isChatOpen: false,
  isFeedbackModalOpen: false,
  isProofUploadOpen: false,
  isRouteModalOpen: false,
  isAuthModalOpen: false,
  authModalTab: 'login',
  activeStepForAction: null,

  setSelectedMunicipality: (selectedMunicipality) => {
    set({ selectedMunicipality });
    get().fetchTasks();
  },

  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSelectedLanguage: (selectedLanguage) => set({ selectedLanguage }),

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  fetchMunicipalities: async () => {
    try {
      const data = await api.getMunicipalities();
      set({ municipalities: data });
    } catch (err: any) {
      console.error('Failed to fetch municipalities', err);
    }
  },

  fetchTasks: async () => {
    set({ isLoadingTasks: true, error: null });
    try {
      const muni = get().selectedMunicipality;
      const filterMuni = muni === 'ALL' ? undefined : muni;
      const data = await api.getAllTasks(filterMuni);
      set({ tasks: data, isLoadingTasks: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch tasks', isLoadingTasks: false });
    }
  },

  executeSearch: async (q) => {
    if (!q || q.trim() === '') {
      set({ searchResults: null, isLoadingSearch: false });
      return;
    }
    set({ isLoadingSearch: true, searchQuery: q });
    try {
      const muni = get().selectedMunicipality;
      const res = await api.searchTasks(q, muni);

      let responseObj: SearchResponse;
      if (Array.isArray(res)) {
        responseObj = {
          query: q,
          totalCount: res.length,
          relatedConcepts: [],
          directMatches: res,
          recommendations: [],
        };
      } else {
        responseObj = res;
      }

      // Client-side fallback if server search returned empty but we have loaded tasks
      if (responseObj.directMatches.length === 0 && responseObj.recommendations.length === 0) {
        const lowerQ = q.toLowerCase();
        const allTasks = get().tasks;
        const matched = allTasks.filter(
          (t) =>
            t.title.toLowerCase().includes(lowerQ) ||
            t.keywords.some((k) => k.toLowerCase().includes(lowerQ)) ||
            t.category.toLowerCase().includes(lowerQ) ||
            t.steps.some((s) => s.title.toLowerCase().includes(lowerQ))
        );

        if (matched.length > 0) {
          responseObj = {
            query: q,
            totalCount: matched.length,
            relatedConcepts: [q],
            directMatches: matched,
            recommendations: [],
          };
        } else if (allTasks.length > 0) {
          // If no direct keyword match, show all tasks as recommendations so user never dead-ends!
          responseObj = {
            query: q,
            totalCount: allTasks.length,
            relatedConcepts: ['municipal services'],
            directMatches: [],
            recommendations: allTasks.map((t) => ({
              ...t,
              matchType: 'recommended' as const,
              matchReason: `Recommended municipal service for "${q}"`,
            })),
          };
        }
      }

      set({ searchResults: responseObj, isLoadingSearch: false });
    } catch (err: any) {
      console.error('Search error', err);
      set({ isLoadingSearch: false });
    }
  },

  fetchTaskDetail: async (taskId) => {
    set({ isLoadingTaskDetail: true, error: null, currentTask: null });
    try {
      let task = await api.getTaskById(taskId).catch(() => null);
      if (!task) {
        task = get().tasks.find((t) => t._id === taskId) || null;
      }
      set({ currentTask: task, isLoadingTaskDetail: false });
      
      // Attempt to load user progress if token is present
      const token = localStorage.getItem('statitude_token');
      if (token) {
        get().fetchUserProgress(taskId);
      }
    } catch (err: any) {
      set({ error: err.message || 'Task not found', isLoadingTaskDetail: false });
    }
  },

  fetchUserProgress: async (taskId) => {
    try {
      const progress = await api.getUserProgress(taskId);
      set({ userProgress: progress });
    } catch (err: any) {
      set({ userProgress: null });
    }
  },

  markStepCompleted: async (taskId, stepId) => {
    try {
      const updatedProgress = await api.markStepComplete(taskId, stepId);
      set({ userProgress: updatedProgress });
    } catch (err: any) {
      console.error('Failed to mark step complete', err);
      // Local fallback progress
      const current = get().userProgress || {
        _id: 'prg_local',
        userId: 'usr_local',
        taskId,
        completedSteps: [],
        startedAt: new Date().toISOString(),
      };
      if (!current.completedSteps.some((s) => s.stepId === stepId)) {
        current.completedSteps.push({
          stepId,
          completedAt: new Date().toISOString(),
          proofDocUrl: '',
        });
      }
      set({ userProgress: { ...current } });
    }
  },

  toggleChat: (open) => set((state) => ({ isChatOpen: open !== undefined ? open : !state.isChatOpen })),
  
  openFeedbackModal: (stepId) => set({ isFeedbackModalOpen: true, activeStepForAction: stepId || null }),
  closeFeedbackModal: () => set({ isFeedbackModalOpen: false, activeStepForAction: null }),
  
  openProofUpload: (stepId) => set({ isProofUploadOpen: true, activeStepForAction: stepId }),
  closeProofUpload: () => set({ isProofUploadOpen: false, activeStepForAction: null }),
  
  openRouteModal: () => set({ isRouteModalOpen: true }),
  closeRouteModal: () => set({ isRouteModalOpen: false }),

  openAuthModal: (tab = 'login') => set({ isAuthModalOpen: true, authModalTab: tab }),
  closeAuthModal: () => set({ isAuthModalOpen: false }),
}));
