/**
 * API Client for Mandarin Master
 * Centralized axios instance with auth, error handling, and typed endpoints
 */

import axios, { AxiosError, AxiosInstance } from 'axios';

// Types
export interface User {
  userId: string;
  email: string;
  username: string;
  preferredLanguage: string;
  createdAt: string;
}

export interface LoginResponse {
  message: string;
  user: User;
  token: string;
}

export interface RegisterData {
  email: string;
  username: string;
  password: string;
  preferredLanguage?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LessonWord {
  word: string;
  pinyin: string;
  meaning: string;
  audioUrl?: string;
}

export interface LessonLine {
  lineId: string;
  chinese: string;
  pinyin: string;
  translation: string;
  words: LessonWord[];
  audioUrl?: string;
}

export interface GrammarExample {
  chinese: string;
  pinyin: string;
  translation: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  description: string;
  examples: GrammarExample[];
}

export interface Lesson {
  _id: string;
  hskLevel: number;
  lessonNumber: number;
  title: string;
  lines: LessonLine[];
  grammarPoints: GrammarPoint[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProgress {
  userId: string;
  hskLevel: number;
  lessonNumber: number;
  linesCompleted: string[];
  lastAccessedAt: string;
  completed: boolean;
}

export interface QuizResult {
  userId: string;
  hskLevel: number;
  lessonNumber: number;
  score: number;
  totalQuestions: number;
  completedAt: string;
}

export interface AIResponse {
  response: string;
  mode: 'grammar' | 'help' | 'practice' | 'recommend';
}

export interface ProgressStats {
  totalLessonsCompleted: number;
  totalLinesCompleted: number;
  averageScore: number;
  currentStreak: number;
}

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for cookie-based auth
});

// Request interceptor (for adding tokens if needed)
api.interceptors.request.use(
  (config) => {
    // Token is in httpOnly cookie, no need to add manually
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor (for error handling)
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      // Redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }

    // Extract error message
    const errorMessage =
      (error.response?.data as any)?.message ||
      (error.response?.data as any)?.error ||
      error.message ||
      'An unknown error occurred';

    return Promise.reject(new Error(errorMessage));
  }
);

// ============ AUTH API ============
export const authAPI = {
  register: async (data: RegisterData): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/register', data);
    return response.data;
  },

  login: async (data: LoginData): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<{ user: User }>('/auth/me');
    return response.data.user;
  },

  updateLanguage: async (language: string): Promise<User> => {
    const response = await api.put<User>('/auth/update-language', {
      preferredLanguage: language,
    });
    return response.data;
  },
};

// ============ LESSONS API ============
export const lessonsAPI = {
  getAllLessons: async (): Promise<Lesson[]> => {
    const response = await api.get<Lesson[]>('/lessons');
    return response.data;
  },

  getLessonsByHSK: async (hskLevel: number): Promise<Lesson[]> => {
    const response = await api.get<Lesson[]>(`/lessons/hsk/${hskLevel}`);
    return response.data;
  },

  getLesson: async (hskLevel: number, lessonNumber: number): Promise<Lesson> => {
    const response = await api.get<Lesson>(
      `/lessons/hsk/${hskLevel}/lesson/${lessonNumber}`
    );
    return response.data;
  },

  generateAudio: async (
    hskLevel: number,
    lessonNumber: number,
    lineId: string
  ): Promise<{ audioUrl: string }> => {
    const response = await api.post<{ audioUrl: string }>(
      `/video/generate-audio`,
      {
        hskLevel,
        lessonNumber,
        lineId,
      }
    );
    return response.data;
  },
};

// ============ PROGRESS API ============
export const progressAPI = {
  getProgress: async (
    hskLevel: number,
    lessonNumber: number
  ): Promise<UserProgress | null> => {
    try {
      const response = await api.get<UserProgress>(
        `/progress/hsk/${hskLevel}/lesson/${lessonNumber}`
      );
      return response.data;
    } catch (error) {
      // Return null if no progress found
      if ((error as any).response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  updateProgress: async (
    hskLevel: number,
    lessonNumber: number,
    lineId: string
  ): Promise<UserProgress> => {
    const response = await api.post<UserProgress>('/progress/update', {
      hskLevel,
      lessonNumber,
      lineId,
    });
    return response.data;
  },

  getAllProgress: async (): Promise<UserProgress[]> => {
    const response = await api.get<UserProgress[]>('/progress/all');
    return response.data;
  },

  getStats: async (): Promise<ProgressStats> => {
    const response = await api.get<ProgressStats>('/progress/stats');
    return response.data;
  },

  submitQuiz: async (
    hskLevel: number,
    lessonNumber: number,
    score: number,
    totalQuestions: number
  ): Promise<QuizResult> => {
    const response = await api.post<QuizResult>('/progress/quiz', {
      hskLevel,
      lessonNumber,
      score,
      totalQuestions,
    });
    return response.data;
  },
};

// ============ AI API ============
export const aiAPI = {
  askGrammarTutor: async (
    hskLevel: number,
    lessonNumber: number,
    question: string
  ): Promise<AIResponse> => {
    const response = await api.post<AIResponse>('/ai/grammar', {
      hskLevel,
      lessonNumber,
      question,
    });
    return response.data;
  },

  askHelpBot: async (question: string): Promise<AIResponse> => {
    const response = await api.post<AIResponse>('/ai/help', {
      question,
    });
    return response.data;
  },

  practiceRoleplay: async (
    scenario: string,
    userMessage: string,
    conversationHistory?: Array<{ role: string; content: string }>
  ): Promise<AIResponse> => {
    const response = await api.post<AIResponse>('/ai/practice', {
      scenario,
      userMessage,
      conversationHistory,
    });
    return response.data;
  },

  getRecommendations: async (): Promise<AIResponse> => {
    const response = await api.post<AIResponse>('/ai/recommend', {});
    return response.data;
  },
};

// ============ HELPER FUNCTIONS ============

/**
 * Check if user is authenticated
 */
export const isAuthenticated = async (): Promise<boolean> => {
  try {
    await authAPI.getCurrentUser();
    return true;
  } catch {
    return false;
  }
};

/**
 * Format error message for display
 */
export const formatError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unknown error occurred';
};

/**
 * Calculate progress percentage
 */
export const calculateProgressPercentage = (
  linesCompleted: number,
  totalLines: number
): number => {
  if (totalLines === 0) return 0;
  return Math.round((linesCompleted / totalLines) * 100);
};

/**
 * Get HSK level name
 */
export const getHSKLevelName = (level: number): string => {
  const names: Record<number, string> = {
    1: 'HSK 1 - Beginner',
    2: 'HSK 2 - Elementary',
    3: 'HSK 3 - Intermediate I',
    4: 'HSK 4 - Intermediate II',
  };
  return names[level] || `HSK ${level}`;
};

export default api;
