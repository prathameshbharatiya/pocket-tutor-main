import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar } from 'lucide-react';

interface RecentSessionsProps {
  sessions?: {
    id: string;
    subject: string;
    title: string;
    duration: string;
    date: string;
    status: string;
  }[];
}

export const RecentSessions: React.FC<RecentSessionsProps> = ({ sessions = [] }) => {
  const defaultSessions = [
    {
      id: '1',
      subject: 'Mathematics',
      title: 'Algebraic Equations',
      duration: '45 min',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      subject: 'Physics',
      title: 'Newton\'s Laws',
      duration: '30 min',
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: '3',
      subject: 'Chemistry',
      title: 'Organic Compounds',
      duration: '60 min',
      date: '2024-01-13',
      status: 'completed'
    }
  ];

  const displaySessions = sessions.length > 0 ? sessions : defaultSessions;

  return (
    <div className="space-y-4">
      {displaySessions.map((session, index) => (
        <motion.div
          key={session.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
        >
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">{session.title}</h3>
              <p className="text-sm text-gray-600">{session.subject} • {session.duration}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-900 font-medium">{session.date}</p>
            <p className="text-xs text-green-600">✓ {session.status}</p>
          </div>
        </motion.div>
      ))}
      
      <div className="mt-4 text-center">
        <a 
          href="/sessions" 
          className="text-blue-600 hover:text-blue-500 font-medium text-sm transition-colors duration-200"
        >
          View all sessions →
        </a>
      </div>
    </div>
  );
};