import express from 'express';
import { AuthRequest } from '../middleware/auth';
import { supabase } from '../config/supabase';
import { catchAsync } from '../middleware/errorHandler';

const router = express.Router();

// Get user profile
router.get('/profile', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    throw error;
  }

  res.json(data);
}));

// Update user profile
router.put('/profile', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const { name, avatar_url } = req.body;

  const { data, error } = await supabase
    .from('users')
    .update({
      name,
      avatar_url,
      updated_at: new Date().toISOString()
    })
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  res.json(data);
}));

// Get user's learning preferences
router.get('/preferences', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;

  const { data, error } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
    throw error;
  }

  res.json(data || {});
}));

// Update learning preferences
router.put('/preferences', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const { 
    learning_style, 
    difficulty_level, 
    preferred_subjects,
    notifications_enabled,
    study_reminders 
  } = req.body;

  const { data, error } = await supabase
    .from('user_preferences')
    .upsert({
      user_id: userId,
      learning_style,
      difficulty_level,
      preferred_subjects,
      notifications_enabled,
      study_reminders,
      updated_at: new Date().toISOString()
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  res.json(data);
}));

// Get user statistics
router.get('/stats', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;

  // Get total sessions
  const { count: totalSessions } = await supabase
    .from('chat_sessions')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  // Get total messages
  const { count: totalMessages } = await supabase
    .from('chat_messages')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  // Get subjects studied
  const { data: subjects } = await supabase
    .from('chat_sessions')
    .select('subject')
    .eq('user_id', userId);

  const uniqueSubjects = [...new Set(subjects?.map(s => s.subject) || [])];

  // Calculate total study time (estimated)
  const totalStudyTime = Math.floor((totalMessages || 0) * 2); // Estimate 2 minutes per message

  res.json({
    total_sessions: totalSessions || 0,
    total_messages: totalMessages || 0,
    total_study_time_minutes: totalStudyTime,
    subjects_studied: uniqueSubjects.length,
    favorite_subjects: uniqueSubjects.slice(0, 3)
  });
}));

export default router;