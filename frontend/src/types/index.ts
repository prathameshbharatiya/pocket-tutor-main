export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  session_id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
  metadata?: {
    subject?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    learning_style?: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
    tokens_used?: number;
  };
}

export interface ChatSession {
  id: string;
  user_id: string;
  title: string;
  subject: string;
  created_at: string;
  updated_at: string;
  message_count: number;
  last_message?: string;
}

export interface TutorResponse {
  content: string;
  suggestions?: string[];
  follow_up_questions?: string[];
  resources?: Resource[];
  confidence_score?: number;
  reasoning?: string;
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  type: 'video' | 'article' | 'exercise' | 'reference';
  description?: string;
  subject: string;
}

export interface LearningProgress {
  user_id: string;
  subject: string;
  total_sessions: number;
  total_messages: number;
  average_session_duration: number;
  topics_covered: string[];
  current_level: 'beginner' | 'intermediate' | 'advanced';
  strengths: string[];
  areas_for_improvement: string[];
  last_activity: string;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  difficulty_levels: ('beginner' | 'intermediate' | 'advanced')[];
  is_active: boolean;
}

export interface APIResponse<T> {
  data?: T;
  error?: string;
  message?: string;
  status: 'success' | 'error';
}

export interface PaginatedResponse<T> extends APIResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}