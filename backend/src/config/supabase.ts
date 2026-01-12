import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Database table types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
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

export interface ChatMessage {
  id: string;
  user_id: string;
  session_id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
  metadata?: {
    subject?: string;
    difficulty?: string;
    learning_style?: string;
    tokens_used?: number;
  };
}

export interface LearningProgress {
  id: string;
  user_id: string;
  subject: string;
  total_sessions: number;
  total_messages: number;
  average_session_duration: number;
  topics_covered: string[];
  current_level: string;
  strengths: string[];
  areas_for_improvement: string[];
  last_activity: string;
}