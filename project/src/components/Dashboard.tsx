import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Brain, Heart, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const moodData = [
  { date: '2025-01-13', mood: 6.5, stress: 4.2 },
  { date: '2025-01-14', mood: 7.2, stress: 3.8 },
  { date: '2025-01-15', mood: 5.8, stress: 6.1 },
  { date: '2025-01-16', mood: 6.9, stress: 4.5 },
  { date: '2025-01-17', mood: 8.1, stress: 3.2 },
  { date: '2025-01-18', mood: 7.5, stress: 3.9 },
  { date: '2025-01-19', mood: 8.3, stress: 2.8 },
];

const emotionDistribution = [
  { name: 'Happy', value: 35, color: '#10B981' },
  { name: 'Calm', value: 25, color: '#3B82F6' },
  { name: 'Stressed', value: 20, color: '#F59E0B' },
  { name: 'Anxious', value: 15, color: '#EF4444' },
  { name: 'Sad', value: 5, color: '#6B7280' },
];

const wellnessActivities = [
  { activity: 'Deep Breathing', completed: 12, goal: 15 },
  { activity: 'Journaling', completed: 8, goal: 10 },
  { activity: 'Exercise', completed: 6, goal: 7 },
  { activity: 'Meditation', completed: 5, goal: 8 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Wellness Dashboard</h1>
        <p className="text-gray-600">Track your mental health journey and celebrate your progress</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Current Mood</p>
              <p className="text-2xl font-bold text-gray-900">8.3/10</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +0.8 from yesterday
              </p>
            </div>
            <Heart className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stress Level</p>
              <p className="text-2xl font-bold text-gray-900">2.8/10</p>
              <p className="text-xs text-blue-600 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1 rotate-180" />
                -1.1 from yesterday
              </p>
            </div>
            <Brain className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Wellness Score</p>
              <p className="text-2xl font-bold text-gray-900">85/100</p>
              <p className="text-xs text-purple-600 flex items-center mt-1">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Great progress!
              </p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Check-ins</p>
              <p className="text-2xl font-bold text-gray-900">7 days</p>
              <p className="text-xs text-orange-600 flex items-center mt-1">
                <Clock className="w-3 h-3 mr-1" />
                Consistent streak
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mood and Stress Trends */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Mood & Stress Trends (7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis domain={[0, 10]} />
              <Tooltip 
                labelFormatter={(date) => new Date(date).toLocaleDateString()}
                formatter={(value: number, name: string) => [value.toFixed(1), name === 'mood' ? 'Mood' : 'Stress']}
              />
              <Line type="monotone" dataKey="mood" stroke="#10B981" strokeWidth={3} dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }} />
              <Line type="monotone" dataKey="stress" stroke="#EF4444" strokeWidth={3} dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Emotion Distribution */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Emotion Distribution (This Week)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={emotionDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {emotionDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Wellness Activities Progress */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Wellness Activities Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {wellnessActivities.map((activity) => (
            <div key={activity.activity} className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">{activity.activity}</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">{activity.completed}/{activity.goal}</span>
                <span className="text-sm font-medium text-blue-600">
                  {Math.round((activity.completed / activity.goal) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((activity.completed / activity.goal) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-blue-500" />
            AI Insights
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-green-50 border-l-4 border-green-400 rounded">
              <p className="text-sm text-green-800">Your mood has improved significantly over the past 3 days. Keep up the great work!</p>
            </div>
            <div className="p-3 bg-blue-50 border-l-4 border-blue-400 rounded">
              <p className="text-sm text-blue-800">Your stress levels are at their lowest this week. The breathing exercises seem to be helping.</p>
            </div>
            <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
              <p className="text-sm text-yellow-800">Consider adding more meditation sessions to maintain your wellness momentum.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <CheckCircle2 className="w-5 h-5 mr-2 text-purple-500" />
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button className="w-full p-3 text-left bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all">
              <div className="font-medium">Start 5-Minute Breathing</div>
              <div className="text-xs opacity-90">Recommended for your current stress level</div>
            </button>
            <button className="w-full p-3 text-left bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all">
              <div className="font-medium">Log Gratitude Entry</div>
              <div className="text-xs opacity-90">Continue your positive momentum</div>
            </button>
            <button className="w-full p-3 text-left bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all">
              <div className="font-medium">Schedule Check-in</div>
              <div className="text-xs opacity-90">Set reminder for tomorrow</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};