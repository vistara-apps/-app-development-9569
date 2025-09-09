import React, { useState } from 'react';
import { Calendar, Download, Filter } from 'lucide-react';
import Card from './Card';
import ProgressBar from './ProgressBar';
import DashboardChart from './DashboardChart';
import { mockUser, mockProgressData, mockWeeklyProgress } from '../data/mockData';

const Progress = () => {
  const [selectedChild, setSelectedChild] = useState(mockUser.children[0].childId);
  const [timeRange, setTimeRange] = useState('week');

  const currentChild = mockUser.children.find(child => child.childId === selectedChild);

  const detailedProgress = [
    { subject: 'Mathematics', completed: 85, total: 100, recentScore: 95, trend: '+8%' },
    { subject: 'Science', completed: 70, total: 100, recentScore: 88, trend: '+12%' },
    { subject: 'English', completed: 60, total: 100, recentScore: 82, trend: '+5%' },
    { subject: 'History', completed: 45, total: 100, recentScore: 76, trend: '+15%' }
  ];

  const strengthsAndWeaknesses = {
    strengths: ['Problem Solving', 'Visual Learning', 'Pattern Recognition'],
    weaknesses: ['Reading Comprehension', 'Time Management', 'Complex Calculations']
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-2">Progress Tracking</h1>
        <p className="text-xl text-white/80">Monitor learning journey and achievements</p>
      </div>

      {/* Controls */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">
                Select Child
              </label>
              <select
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {mockUser.children.map(child => (
                  <option key={child.childId} value={child.childId}>
                    {child.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">
                Time Range
              </label>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
              </select>
            </div>
          </div>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-all">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </Card>

      {/* Child Overview */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-textPrimary mb-2">{currentChild.name}</h2>
            <div className="flex items-center space-x-4 text-textSecondary">
              <span>Level {currentChild.currentLevel}</span>
              <span>•</span>
              <span>{currentChild.points} Points</span>
              <span>•</span>
              <span>{currentChild.learningStyle} Learner</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
            {currentChild.badgesEarned.map((badge, index) => (
              <span key={index} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm">
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DashboardChart 
              data={mockWeeklyProgress} 
              variant="line" 
              title="Performance Trend"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Overall Progress</h3>
            <div className="space-y-4">
              <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-primary mb-1">89%</div>
                <div className="text-sm text-textSecondary">Average Score</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-1">47</div>
                <div className="text-sm text-textSecondary">Lessons Completed</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 mb-1">12h</div>
                <div className="text-sm text-textSecondary">Time Spent Learning</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Subject Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-textPrimary mb-6">Subject Progress</h3>
          <div className="space-y-6">
            {detailedProgress.map((subject, index) => (
              <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-textPrimary">{subject.subject}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-green-600 font-medium">{subject.trend}</span>
                    <span className="text-sm text-textSecondary">{subject.recentScore}%</span>
                  </div>
                </div>
                <ProgressBar progress={subject.completed} />
                <div className="flex justify-between text-xs text-textSecondary mt-1">
                  <span>{subject.completed}/{subject.total} lessons</span>
                  <span>Last score: {subject.recentScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-textPrimary mb-6">Strengths & Areas for Improvement</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-green-600 mb-3 flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Strengths
              </h4>
              <div className="space-y-2">
                {strengthsAndWeaknesses.strengths.map((strength, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-green-800">{strength}</span>
                    <div className="w-16 h-2 bg-green-200 rounded-full">
                      <div className="h-2 bg-green-500 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-orange-600 mb-3 flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                Areas for Improvement
              </h4>
              <div className="space-y-2">
                {strengthsAndWeaknesses.weaknesses.map((weakness, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <span className="text-orange-800">{weakness}</span>
                    <div className="w-16 h-2 bg-orange-200 rounded-full">
                      <div className="h-2 bg-orange-500 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Detailed Chart */}
      <DashboardChart 
        data={mockProgressData} 
        variant="bar" 
        title="Subject Completion Overview"
      />
    </div>
  );
};

export default Progress;