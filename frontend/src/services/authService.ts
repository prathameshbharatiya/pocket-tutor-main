import { createClient } from '@supabase/supabase-js';
import type { User } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AuthResponse {
  user: User | null;
  error: string | null;
}

export class AuthService {
  static supabase = supabase;

  static async signUp(email: string, password: string, name: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      });

      if (error) throw error;

      return {
        user: data.user ? {
          id: data.user.id,
          email: data.user.email!,
          name: data.user.user_metadata?.name || '',
          created_at: data.user.created_at,
          updated_at: data.user.updated_at,
        } : null,
        error: null,
      };
    } catch (error: any) {
      return {
        user: null,
        error: error.message || 'An error occurred during sign up',
      };
    }
  }

  static async signIn(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      return {
        user: data.user ? {
          id: data.user.id,
          email: data.user.email!,
          name: data.user.user_metadata?.name || '',
          created_at: data.user.created_at,
          updated_at: data.user.updated_at,
        } : null,
        error: null,
      };
    } catch (error: any) {
      return {
        user: null,
        error: error.message || 'An error occurred during sign in',
      };
    }
  }

  static async signOut(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      return { error: null };
    } catch (error: any) {
      return {
        error: error.message || 'An error occurred during sign out',
      };
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error || !user) return null;

      return {
        id: user.id,
        email: user.email!,
        name: user.user_metadata?.name || '',
        created_at: user.created_at,
        updated_at: user.updated_at,
      };
    } catch {
      return null;
    }
  }

  static async resetPassword(email: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;

      return { error: null };
    } catch (error: any) {
      return {
        error: error.message || 'An error occurred during password reset',
      };
    }
  }
}