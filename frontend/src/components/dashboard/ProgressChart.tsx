import React from 'react';

interface ProgressChartProps {
  data?: any[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data = [] }) => {
  // Mock data for the chart
  const mockData = [
    { date: '2024-01-08', sessions: 1, messages: 8 },
    { date: '2024-01-09', sessions: 2, messages: 15 },
    { date: '2024-01-10', sessions: 1, messages: 6 },
    { date: '2024-01-11', sessions: 3, messages: 22 },
    { date: '2024-01-12', sessions: 2, messages: 18 },
    { date: '2024-01-13', sessions: 4, messages: 31 },
    { date: '2024-01-14', sessions: 2, messages: 14 },
  ];

  const displayData = data.length > 0 ? data : mockData;
  const maxSessions = Math.max(...displayData.map(d => d.sessions));
  const maxMessages = Math.max(...displayData.map(d => d.messages));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Weekly Progress</h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Sessions</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Messages</span>
          </div>
        </div>
      </div>
      
      <div className="h-48 bg-gray-50 rounded-lg p-4">
        <div className="relative h-full">
          {/* Simple bar chart representation */}
          <div className="flex items-end justify-between h-full space-x-2">
            {displayData.map((item, index) => (
              <div key={item.date} className="flex flex-col items-center flex-1">
                <div className="w-full space-y-1">
                  {/* Sessions bar */}
                  <div
                    className="bg-blue-500 rounded-t"
                    style={{
                      height: `${(item.sessions / maxSessions) * 60}px`,
                      minHeight: '4px'
                    }}
                  />
                  {/* Messages bar */}
                  <div
                    className="bg-green-500 rounded-b"
                    style={{
                      height: `${(item.messages / maxMessages) * 30}px`,
                      minHeight: '4px'
                    }}
                  />
                </div>
                <span className="text-xs text-gray-500 mt-1 transform -rotate-45 origin-center">
                  {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-sm text-gray-600">
          This week you've had {displayData.reduce((sum, d) => sum + d.sessions, 0)} sessions 
          and {displayData.reduce((sum, d) => sum + d.messages, 0)} messages!
        </p>
      </div>
    </div>
  );
};