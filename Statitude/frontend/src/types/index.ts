/* ── Statitude Type Definitions ───────────────────────── */

export interface GeoCoord {
  lat: number;
  lng: number;
}

export interface RequiredDocument {
  name: string;
  official: boolean;
}

export interface Step {
  stepId: string;
  title: string;
  officeType: string;
  address?: string;
  officeLocation?: {
    address: string;
    lat: number;
    lng: number;
  };
  geo?: GeoCoord;
  googleMapsUrl?: string;
  requiredDocuments: RequiredDocument[];
  estimatedCost?: number;
  estimatedCostInRupees?: number;
  estimatedDurationMins?: number;
  estimatedDays?: number;
  officeTimings?: string;
  holidayNotes?: string;
  dependsOn?: string[];
  dependsOnStepIds?: string[];
}

// Alias for Step
export type TaskStep = Step;

export interface CivicTask {
  _id: string;
  title: string;
  description?: string;
  municipality: string;
  city: string;
  state: string;
  keywords: string[];
  category: string;
  verified: boolean;
  lastVerifiedAt?: string;
  steps: Step[];
  googleMapsDirectionsUrl?: string;
  totalMapStops?: number;
  createdAt: string;
  updatedAt: string;
  /* search-result extras */
  matchType?: 'direct' | 'recommended';
  matchReason?: string;
  _score?: number;
}

export interface Municipality {
  code: string;
  city: string;
  state: string;
  taskCount: number;
}

// Alias for Municipality
export type MunicipalityInfo = Municipality;

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  language: string;
  municipality: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  language?: string;
  municipality?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface CompletedStep {
  stepId: string;
  completedAt: string;
  proofDocUrl: string;
}

export interface UserProgress {
  _id: string;
  userId: string;
  taskId: string;
  completedSteps: CompletedStep[];
  startedAt: string;
}

export interface MapStop {
  stepNumber: number;
  stopNumber?: number;
  stepId: string;
  title?: string;
  officeType: string;
  address?: string;
  lat: number;
  lng: number;
  officeTimings?: string;
  googleMapsUrl?: string;
}

export interface TaskMap {
  taskId: string;
  taskTitle: string;
  municipality: string;
  city: string;
  totalStops: number;
  googleMapsDirectionsUrl: string;
  stops: MapStop[];
  bounds?: {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
  };
}

export type TaskRoute = TaskMap;

export interface MultiTaskRoute {
  municipality: string;
  tasksCount: number;
  tasks: { id: string; title: string }[];
  totalStops: number;
  googleMapsDirectionsUrl: string;
  stops: MapStop[];
}

export interface SearchRecommendation {
  query: string;
  totalCount: number;
  relatedConcepts: string[];
  directMatches: CivicTask[];
  recommendations: CivicTask[];
}

export type SearchResponse = SearchRecommendation;

export interface FeedbackPayload {
  taskId: string;
  stepId?: string;
  rating: number;
  comment?: string;
  flaggedOutdated?: boolean;
}

export interface Feedback extends FeedbackPayload {
  _id: string;
  userId: string;
  status: 'pending' | 'reviewed';
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatResponse {
  reply: string;
  source: 'gemini' | 'grounded-fallback';
  model?: string;
  relevantTasks?: { id: string; title: string; municipality: string }[];
}

export type ConfidenceLevel = 'official' | 'practice' | 'unknown' | 'needs-confirming';
export type StepNodeType = 'form' | 'document' | 'office-visit' | 'payment' | 'inward' | 'wait' | 'decision' | 'online';
