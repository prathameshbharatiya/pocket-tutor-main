import express from 'express';
import { AuthRequest } from '../middleware/auth';
import { supabase } from '../config/supabase';
import { catchAsync } from '../middleware/errorHandler';

const router = express.Router();

// Get user's learning progress by subject
router.get('/subjects/:subject', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const subject = req.params.subject;

  // Get sessions for this subject
  const { data: sessions, error: sessionsError } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('user_id', userId)
    .eq('subject', subject)
    .order('created_at', { ascending: false });

  if (sessionsError) {
    throw sessionsError;
  }

  // Get messages for this subject
  const { data: messages, error: messagesError } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('user_id', userId)
    .eq('metadata->subject', subject)
    .order('timestamp', { ascending: true });

  if (messagesError) {
    throw messagesError;
  }

  // Calculate progress metrics
  const totalSessions = sessions?.length || 0;
  const totalMessages = messages?.length || 0;
  const userMessages = messages?.filter(m => m.role === 'user') || [];
  const aiMessages = messages?.filter(m => m.role === 'assistant') || [];

  // Estimate study time (rough calculation)
  const estimatedStudyTime = userMessages.length * 3; // 3 minutes per user message

  // Determine current level based on activity
  let currentLevel = 'beginner';
  if (totalSessions > 20 && totalMessages > 200) {
    currentLevel = 'advanced';
  } else if (totalSessions > 5 && totalMessages > 50) {
    currentLevel = 'intermediate';
  }

  // Analyze topics covered (from message content analysis)
  const topicsCovered = extractTopicsFromMessages(userMessages);

  res.json({
    subject,
    total_sessions: totalSessions,
    total_messages: totalMessages,
    estimated_study_time_minutes: estimatedStudyTime,
    current_level: currentLevel,
    topics_covered: topicsCovered,
    last_activity: sessions?.[0]?.created_at || null,
    progress_percentage: calculateProgressPercentage(totalSessions, currentLevel)
  });
}));

// Get overall learning progress
router.get('/overview', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;

  // Get all user sessions
  const { data: sessions, error: sessionsError } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (sessionsError) {
    throw sessionsError;
  }

  // Get all user messages
  const { data: messages, error: messagesError } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('user_id', userId)
    .order('timestamp', { ascending: true });

  if (messagesError) {
    throw messagesError;
  }

  // Calculate overall metrics
  const totalSessions = sessions?.length || 0;
  const totalMessages = messages?.length || 0;
  const uniqueSubjects = [...new Set(sessions?.map(s => s.subject) || [])];
  const totalStudyTime = messages ? Math.floor(messages.length * 2) : 0;

  // Get learning streak (simplified - days with activity)
  const learningStreak = calculateLearningStreak(sessions || []);

  // Get recent achievements (mock data for MVP)
  const achievements = generateAchievements(totalSessions, totalMessages);

  res.json({
    total_sessions: totalSessions,
    total_messages: totalMessages,
    total_study_time_minutes: totalStudyTime,
    unique_subjects: uniqueSubjects.length,
    learning_streak_days: learningStreak,
    favorite_subjects: uniqueSubjects.slice(0, 3),
    achievements
  });
}));

// Get progress by time period
router.get('/timeframe/:period', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const period = req.params.period; // 'week', 'month', 'year'
  
  const now = new Date();
  let startDate: Date;

  switch (period) {
    case 'week':
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case 'month':
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case 'year':
      startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      break;
    default:
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  }

  // Get sessions in timeframe
  const { data: sessions, error } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('user_id', userId)
    .gte('created_at', startDate.toISOString())
    .order('created_at', { ascending: true });

  if (error) {
    throw error;
  }

  // Group by day and calculate daily metrics
  const dailyProgress = groupSessionsByDay(sessions || []);

  res.json({
    period,
    start_date: startDate.toISOString(),
    end_date: now.toISOString(),
    daily_progress: dailyProgress,
    total_sessions: sessions?.length || 0,
    total_messages: sessions?.reduce((sum, s) => sum + s.message_count, 0) || 0
  });
}));

// Helper functions
function extractTopicsFromMessages(messages: any[]): string[] {
  const topics: string[] = [];
  const topicKeywords = {
    'Algebra': ['algebra', 'equation', 'variable', 'polynomial'],
    'Calculus': ['calculus', 'derivative', 'integral', 'limit'],
    'Physics': ['physics', 'force', 'energy', 'momentum'],
    'Chemistry': ['chemistry', 'atom', 'molecule', 'reaction'],
    'Biology': ['biology', 'cell', 'organism', 'evolution']
  };

  const content = messages.map(m => m.content.toLowerCase()).join(' ');

  Object.entries(topicKeywords).forEach(([topic, keywords]) => {
    if (keywords.some(keyword => content.includes(keyword))) {
      topics.push(topic);
    }
  });

  return [...new Set(topics)];
}

function calculateProgressPercentage(totalSessions: number, level: string): number {
  const baseProgress = Math.min(totalSessions * 2, 80); // 2% per session, max 80%
  
  const levelBonus = {
    'beginner': 0,
    'intermediate': 10,
    'advanced': 20
  }[level] || 0;

  return Math.min(baseProgress + levelBonus, 100);
}

function calculateLearningStreak(sessions: any[]): number {
  if (sessions.length === 0) return 0;

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  const sessionDates = sessions
    .map(s => new Date(s.created_at))
    .map(date => {
      date.setHours(0, 0, 0, 0);
      return date;
    })
    .sort((a, b) => b.getTime() - a.getTime());

  const uniqueDates = [...new Set(sessionDates.map(d => d.getTime()))]
    .map(timestamp => new Date(timestamp));

  for (const sessionDate of uniqueDates) {
    if (sessionDate.getTime() === currentDate.getTime()) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

function generateAchievements(totalSessions: number, totalMessages: number) {
  const achievements = [];

  if (totalSessions >= 1) {
    achievements.push({ title: 'First Steps', description: 'Completed your first tutoring session', icon: '🎯' });
  }
  if (totalSessions >= 10) {
    achievements.push({ title: 'Dedicated Learner', description: 'Completed 10 tutoring sessions', icon: '📚' });
  }
  if (totalMessages >= 50) {
    achievements.push({ title: 'Chat Master', description: 'Sent 50 messages to your tutor', icon: '💬' });
  }
  if (totalSessions >= 25) {
    achievements.push({ title: 'Knowledge Seeker', description: 'Completed 25 tutoring sessions', icon: '🧠' });
  }

  return achievements;
}

function groupSessionsByDay(sessions: any[]) {
  const dailyProgress: { [key: string]: { sessions: number; messages: number } } = {};

  sessions.forEach(session => {
    const date = new Date(session.created_at).toISOString().split('T')[0];
    
    if (!dailyProgress[date]) {
      dailyProgress[date] = { sessions: 0, messages: 0 };
    }
    
    dailyProgress[date].sessions++;
    dailyProgress[date].messages += session.message_count;
  });

  return Object.entries(dailyProgress).map(([date, stats]) => ({
    date,
    ...stats
  }));
}

export default router;