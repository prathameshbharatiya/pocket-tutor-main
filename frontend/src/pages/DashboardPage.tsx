import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, TrendingUp, Clock, Award, MessageSquare, Calendar } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { RecentSessions } from '../components/dashboard/RecentSessions';
import { ProgressChart } from '../components/dashboard/ProgressChart';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Sessions',
      value: '24',
      change: '+12%',
      icon: MessageSquare,
      color: 'bg-blue-500'
    },
    {
      title: 'Hours Learned',
      value: '18.5',
      change: '+8%',
      icon: Clock,
      color: 'bg-green-500'
    },
    {
      title: 'Current Streak',
      value: '7 days',
      change: '+3 days',
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      title: 'Achievements',
      value: '5',
      change: '+2 new',
      icon: Award,
      color: 'bg-orange-500'
    }
  ];

  const recentSessions = [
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name?.split(' ')[0] || 'Student'}! 👋
          </h1>
          <p className="text-gray-600">
            Continue your learning journey. You're doing great!
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <div key={stat.title} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600 font-medium">{stat.change}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="/tutor"
                  className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors duration-200 group"
                >
                  <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
                  <div>
                    <h3 className="font-medium text-gray-900 group-hover:text-blue-600">
                      Start Tutoring
                    </h3>
                    <p className="text-sm text-gray-600">Begin a new session</p>
                  </div>
                </a>
                
                <div className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-colors duration-200 group">
                  <Calendar className="h-8 w-8 text-purple-600 mr-3" />
                  <div>
                    <h3 className="font-medium text-gray-900 group-hover:text-purple-600">
                      Schedule
                    </h3>
                    <p className="text-sm text-gray-600">Plan your study time</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Progress Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Learning Progress</h2>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Progress chart will be displayed here</p>
              </div>
            </motion.div>

            {/* Recent Sessions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Sessions</h2>
              <div className="space-y-4">
                {recentSessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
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
                      <p className="text-xs text-green-600">✓ Completed</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <a href="/sessions" className="text-blue-600 hover:text-blue-500 font-medium">
                  View all sessions →
                </a>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Study Streak */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card bg-gradient-to-br from-orange-500 to-red-500 text-white"
            >
              <h3 className="text-lg font-semibold mb-2">🔥 Study Streak</h3>
              <p className="text-3xl font-bold mb-1">7 days</p>
              <p className="text-orange-100 text-sm">
                Keep it up! You're on fire!
              </p>
            </motion.div>

            {/* Today's Goal */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Goal</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Study Time</span>
                  <span className="text-sm font-medium">45/60 min</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <p className="text-xs text-gray-500">15 minutes left to reach your goal!</p>
              </div>
            </motion.div>

            {/* Recommended Subjects */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended for You</h3>
              <div className="space-y-3">
                {['Mathematics', 'Physics', 'Chemistry'].map((subject) => (
                  <div key={subject} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-900">{subject}</span>
                    <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                      Study
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};