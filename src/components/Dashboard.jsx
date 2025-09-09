import React from 'react';
import { Users, BookOpen, Trophy, TrendingUp } from 'lucide-react';
import Card from './Card';
import ProgressBar from './ProgressBar';
import DashboardChart from './DashboardChart';
import { mockUser, mockProgressData, mockWeeklyProgress } from '../data/mockData';

const Dashboard = () => {
  const { children } = mockUser;
  const activeChild = children[0]; // Default to first child

  const stats = [
    {
      title: 'Active Students',
      value: children.length,
      icon: Users,
      change: '+2 this month'
    },
    {
      title: 'Lessons Completed',
      value: 47,
      icon: BookOpen,
      change: '+12 this week'
    },
    {
      title: 'Achievement Points',
      value: activeChild.points,
      icon: Trophy,
      change: '+150 today'
    },
    {
      title: 'Average Score',
      value: '89%',
      icon: TrendingUp,
      change: '+5% this week'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-2">Welcome to Dashboard</h1>
        <p className="text-xl text-white/80">Track your family's learning journey</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg mx-auto mb-4">
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-textPrimary mb-1">{stat.value}</h3>
            <p className="text-textSecondary text-sm mb-2">{stat.title}</p>
            <p className="text-green-600 text-xs font-medium">{stat.change}</p>
          </Card>
        ))}
      </div>

      {/* Active Child Info */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-textPrimary mb-2">
              {activeChild.name}'s Progress
            </h2>
            <p className="text-textSecondary">Level {activeChild.currentLevel} • {activeChild.points} points</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
            {activeChild.badgesEarned.slice(0, 3).map((badge, index) => (
              <span key={index} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm">
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Subject Progress</h3>
            <div className="space-y-4">
              {mockProgressData.map((subject, index) => (
                <ProgressBar
                  key={index}
                  progress={subject.completed}
                  label={subject.subject}
                />
              ))}
            </div>
          </div>
          <div>
            <DashboardChart 
              data={mockWeeklyProgress} 
              variant="line" 
              title="Weekly Performance"
            />
          </div>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardChart 
          data={mockProgressData} 
          variant="bar" 
          title="Subject Completion Rate"
        />
        <Card>
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Trophy className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-textPrimary">Completed Fractions Fundamentals</p>
                <p className="text-xs text-textSecondary">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-textPrimary">Started Plant Life Cycles</p>
                <p className="text-xs text-textSecondary">1 day ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Trophy className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-textPrimary">Earned Math Master badge</p>
                <p className="text-xs text-textSecondary">3 days ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;