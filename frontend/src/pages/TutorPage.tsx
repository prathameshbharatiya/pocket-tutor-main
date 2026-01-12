import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, MicOff, BookOpen, Settings, MessageSquare } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { ChatMessage } from '../types';
import { ChatInterface } from '../components/tutor/ChatInterface';
import { SubjectSelector } from '../components/tutor/SubjectSelector';
import { TypingIndicator } from '../components/tutor/TypingIndicator';

export const TutorPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedSubject, setSelectedSubject] = useState('math');
  const [isTyping, setIsTyping] = useState(false);
  const [currentSession, setCurrentSession] = useState<string | null>(null);
  
  const subjects = [
    { id: 'math', name: 'Mathematics', icon: '📐', color: 'bg-blue-500' },
    { id: 'science', name: 'Science', icon: '🔬', color: 'bg-green-500' },
    { id: 'english', name: 'English', icon: '📚', color: 'bg-purple-500' },
    { id: 'history', name: 'History', icon: '🏛️', color: 'bg-orange-500' },
    { id: 'physics', name: 'Physics', icon: '⚡', color: 'bg-indigo-500' },
    { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: 'bg-pink-500' },
  ];

  const handleStartSession = (subject: string) => {
    setSelectedSubject(subject);
    // In a real app, you would create a new chat session here
    const sessionId = `session-${Date.now()}`;
    setCurrentSession(sessionId);
  };

  const handleSendMessage = async (message: string) => {
    if (!currentSession) return;
    
    // Add user message to chat
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      user_id: user?.id || '',
      session_id: currentSession,
      content: message,
      role: 'user',
      timestamp: new Date().toISOString(),
    };

    // Show typing indicator
    setIsTyping(true);
    
    // Simulate AI response (in real app, this would call your AI service)
    setTimeout(() => {
      setIsTyping(false);
      // Add AI response here
    }, 2000);
  };

  if (!currentSession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              What would you like to learn today?
            </h1>
            <p className="text-xl text-gray-600">
              Select a subject to start your personalized tutoring session
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => handleStartSession(subject.id)}
                className="card cursor-pointer hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="text-center">
                  <div className={`${subject.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl group-hover:scale-110 transition-transform duration-300`}>
                    {subject.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {subject.name}
                  </h3>
                  <p className="text-gray-600">
                    Get help with {subject.name.toLowerCase()} concepts and problems
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <div className="bg-blue-50 rounded-lg p-6">
              <MessageSquare className="h-8 w-8 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Not sure what to choose?
              </h3>
              <p className="text-gray-600 mb-4">
                Start with a free-form conversation and I'll help you identify the best subject area for your needs.
              </p>
              <button
                onClick={() => handleStartSession('general')}
                className="btn-primary"
              >
                Start General Conversation
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white`}>
              {subjects.find(s => s.id === selectedSubject)?.icon}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {subjects.find(s => s.id === selectedSubject)?.name} Tutor
              </h1>
              <p className="text-gray-600">
                Ask me anything about this subject
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setCurrentSession(null)}
            className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
          >
            <Settings className="h-6 w-6" />
          </button>
        </div>

        {/* Chat Interface */}
        <ChatInterface
          sessionId={currentSession}
          subject={selectedSubject}
          onSendMessage={handleSendMessage}
          isTyping={isTyping}
        />
      </div>
    </div>
  );
};