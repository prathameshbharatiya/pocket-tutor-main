import React from 'react';
import { TrendingUp, Users, Clock, BookOpen } from 'lucide-react';

interface DashboardStatsProps {
  // Add any props if needed in the future
}

export const DashboardStats: React.FC<DashboardStatsProps> = () => {
  const stats = [
    {
      title: 'Total Sessions',
      value: '24',
      change: '+12%',
      icon: BookOpen,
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
      icon: Users,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
    </div>
  );
};