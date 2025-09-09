import React from 'react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  Clock, 
  Target, 
  Trophy, 
  TrendingUp,
  BookOpen,
  Star,
  Users,
  Calendar
} from 'lucide-react'

const Dashboard = ({ user }) => {
  const weeklyData = [
    { day: 'Mon', minutes: 45, completed: 3 },
    { day: 'Tue', minutes: 30, completed: 2 },
    { day: 'Wed', minutes: 60, completed: 4 },
    { day: 'Thu', minutes: 40, completed: 3 },
    { day: 'Fri', minutes: 55, completed: 4 },
    { day: 'Sat', minutes: 35, completed: 2 },
    { day: 'Sun', minutes: 25, completed: 1 }
  ]

  const subjectData = [
    { subject: 'Math', progress: 85, color: '#8B5CF6' },
    { subject: 'Science', progress: 72, color: '#06B6D4' },
    { subject: 'Reading', progress: 94, color: '#10B981' },
    { subject: 'History', progress: 68, color: '#F59E0B' }
  ]

  const COLORS = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B']

  const stats = [
    {
      title: 'Total Study Time',
      value: '28h 45m',
      change: '+12%',
      icon: Clock,
      color: 'bg-purple-500'
    },
    {
      title: 'Pods Completed',
      value: '156',
      change: '+8%',
      icon: Target,
      color: 'bg-blue-500'
    },
    {
      title: 'Badges Earned',
      value: '23',
      change: '+15%',
      icon: Trophy,
      color: 'bg-green-500'
    },
    {
      title: 'Current Streak',
      value: '7 days',
      change: '+2',
      icon: TrendingUp,
      color: 'bg-orange-500'
    }
  ]

  const recentActivities = [
    { child: 'Emma', activity: 'Completed "Fractions Basics"', time: '2 hours ago', points: 150 },
    { child: 'Luke', activity: 'Earned "Science Explorer" badge', time: '4 hours ago', points: 200 },
    { child: 'Emma', activity: 'Started "Ancient Egypt" pod', time: '1 day ago', points: 50 },
    { child: 'Luke', activity: 'Completed weekly math challenge', time: '2 days ago', points: 300 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-effect rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Welcome back, {user.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-white/80">
              Your children have completed 12 lessons this week. Keep up the great work!
            </p>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <Calendar className="w-5 h-5" />
            <span>{new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="glass-effect rounded-lg p-6 animate-slideUp" style={{animationDelay: `${index * 100}ms`}}>
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
              </div>
              <h3 className="text-white/70 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">Weekly Activity</h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" stroke="rgba(255,255,255,0.7)" />
              <YAxis stroke="rgba(255,255,255,0.7)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: 'white'
                }}
              />
              <Bar dataKey="minutes" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subject Progress */}
        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">Subject Progress</h2>
          </div>
          <div className="space-y-4">
            {subjectData.map((subject, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{subject.subject}</span>
                  <span className="text-white/80 text-sm">{subject.progress}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${subject.progress}%`,
                      backgroundColor: subject.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">Recent Activities</h2>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {activity.child[0]}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{activity.activity}</p>
                  <div className="flex items-center gap-2 text-sm text-white/70">
                    <span>{activity.child}</span>
                    <span>•</span>
                    <span>{activity.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-4 h-4" />
                  <span className="font-medium">{activity.points}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">Quick Actions</h2>
          </div>
          <div className="space-y-4">
            <button className="w-full p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white font-medium hover:from-purple-600 hover:to-pink-600 transition-all">
              Start New Lesson
            </button>
            <button className="w-full p-4 bg-white/10 rounded-lg text-white font-medium hover:bg-white/20 transition-all border border-white/20">
              View All Progress
            </button>
            <button className="w-full p-4 bg-white/10 rounded-lg text-white font-medium hover:bg-white/20 transition-all border border-white/20">
              Manage Children
            </button>
            <button className="w-full p-4 bg-white/10 rounded-lg text-white font-medium hover:bg-white/20 transition-all border border-white/20">
              Download Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard