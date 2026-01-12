import express from 'express';
import { body, validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth';
import { supabase } from '../config/supabase';
import { catchAsync } from '../middleware/errorHandler';

const router = express.Router();

// Create new chat session
router.post('/sessions', catchAsync(async (req: AuthRequest, res) => {
  const { subject, title } = req.body;
  const userId = req.user!.id;

  const { data, error } = await supabase
    .from('chat_sessions')
    .insert([
      {
        user_id: userId,
        subject,
        title: title || `${subject} Session`,
        message_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
    ])
    .select()
    .single();

  if (error) {
    throw error;
  }

  res.status(201).json(data);
}));

// Get user's chat sessions
router.get('/sessions', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = (page - 1) * limit;

  const { data, error, count } = await supabase
    .from('chat_sessions')
    .select('*', { count: 'exact' })
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    throw error;
  }

  res.json({
    data,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit)
    }
  });
}));

// Get specific session
router.get('/sessions/:id', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const sessionId = req.params.id;

  const { data, error } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('id', sessionId)
    .eq('user_id', userId)
    .single();

  if (error) {
    throw error;
  }

  res.json(data);
}));

// Get session messages
router.get('/sessions/:id/messages', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const sessionId = req.params.id;
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 50;
  const offset = (page - 1) * limit;

  const { data, error, count } = await supabase
    .from('chat_messages')
    .select('*', { count: 'exact' })
    .eq('session_id', sessionId)
    .eq('user_id', userId)
    .order('timestamp', { ascending: true })
    .range(offset, offset + limit - 1);

  if (error) {
    throw error;
  }

  res.json({
    data,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit)
    }
  });
}));

// Send message to AI tutor
router.post('/sessions/:id/messages', [
  body('content').notEmpty().trim(),
  body('subject').notEmpty().trim(),
], catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const sessionId = req.params.id;
  const { content, subject } = req.body;

  // Verify session exists and belongs to user
  const { data: session } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('id', sessionId)
    .eq('user_id', userId)
    .single();

  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  // Store user message
  const { data: userMessage, error: userMsgError } = await supabase
    .from('chat_messages')
    .insert([
      {
        user_id: userId,
        session_id: sessionId,
        content,
        role: 'user',
        timestamp: new Date().toISOString(),
        metadata: { subject }
      }
    ])
    .select()
    .single();

  if (userMsgError) {
    throw userMsgError;
  }

  try {
    // Call AI service
    const axios = require('axios');
    const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
    
    const { data: aiResponse } = await axios.post(
      `${aiServiceUrl}/chat`,
      {
        message: content,
        session_id: sessionId,
        subject,
        context: req.body.context || []
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': req.headers.authorization
        }
      }
    );

    // Store AI response
    const { data: aiMessage, error: aiMsgError } = await supabase
      .from('chat_messages')
      .insert([
        {
          user_id: userId,
          session_id: sessionId,
          content: aiResponse.content,
          role: 'assistant',
          timestamp: new Date().toISOString(),
          metadata: { 
            subject,
            suggestions: aiResponse.suggestions,
            follow_up_questions: aiResponse.follow_up_questions,
            confidence_score: aiResponse.confidence_score
          }
        }
      ])
      .select()
      .single();

    if (aiMsgError) {
      throw aiMsgError;
    }

    // Update session message count and last message
    await supabase
      .from('chat_sessions')
      .update({
        message_count: session.message_count + 2,
        last_message: content,
        updated_at: new Date().toISOString()
      })
      .eq('id', sessionId);

    res.json({
      userMessage,
      aiResponse: aiMessage
    });

  } catch (aiError: any) {
    console.error('AI service error:', aiError);
    
    // Return a fallback response
    const fallbackResponse = {
      content: "I'm sorry, I'm having trouble connecting to my AI service right now. Please try again in a moment.",
      role: 'assistant',
      timestamp: new Date().toISOString(),
      metadata: { 
        subject,
        is_fallback: true
      }
    };

    const { data: aiMessage } = await supabase
      .from('chat_messages')
      .insert([
        {
          user_id: userId,
          session_id: sessionId,
          content: fallbackResponse.content,
          role: 'assistant',
          timestamp: fallbackResponse.timestamp,
          metadata: fallbackResponse.metadata
        }
      ])
      .select()
      .single();

    res.json({
      userMessage,
      aiResponse: aiMessage
    });
  }
}));

// Delete session
router.delete('/sessions/:id', catchAsync(async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const sessionId = req.params.id;

  // Delete messages first
  await supabase
    .from('chat_messages')
    .delete()
    .eq('session_id', sessionId)
    .eq('user_id', userId);

  // Delete session
  const { error } = await supabase
    .from('chat_sessions')
    .delete()
    .eq('id', sessionId)
    .eq('user_id', userId);

  if (error) {
    throw error;
  }

  res.json({ message: 'Session deleted successfully' });
}));

export default router;