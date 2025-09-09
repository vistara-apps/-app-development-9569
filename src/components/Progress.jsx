import React, { useState } from 'react'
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts'
import { 
  TrendingUp, 
  Award, 
  Target, 
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'

const Progress = ({ user }) => {
  const [selectedChild, setSelectedChild] = useState(user.children[0])
  const [timeRange, setTimeRange] = useState('week')

  const weeklyProgress = [
    { week: 'Week 1', math: 85, science: 72, reading: 90, history: 68 },
    { week: 'Week 2', math: 88, science: 75, reading: 92, history: 70 },
    { week: 'Week 3', math: 90, science: 78, reading: 88, history: 73 },
    { week: 'Week 4', math: 92, science: 82, reading: 95, history: 75 }
  ]

  const skillsData = [
    { skill: 'Problem Solving', score: 85, fullMark: 100 },
    { skill: 'Critical Thinking', score: 78, fullMark: 100 },
    { skill: 'Creativity', score: 92, fullMark: 100 },
    { skill: 'Memory', score: 88, fullMark: 100 },
    { skill: 'Focus', score: 75, fullMark: 100 },
    { skill: 'Comprehension', score: 90, fullMark: 100 }
  ]

  const achievements = [
    { title: 'Math Wizard', description: 'Completed 50 math pods', date: '2024-01-15', type: 'gold' },
    { title: 'Science Explorer', description: 'Discovered all planets', date: '2024-01-10', type: 'silver' },
    { title: 'Reading Champion', description: 'Read 100 stories', date: '2024-01-05', type: 'bronze' },
    { title: 'History Buff', description: 'Learned about 10 civilizations', date: '2023-12-28', type: 'gold' }
  ]

  const subjects = [
    { name: 'Mathematics', progress: 92, trend: '+5%', completed: 45, total: 50, color: 'bg-purple-500' },
    { name: 'Science', progress: 82, trend: '+8%', completed: 33, total: 40, color: 'bg-blue-500' },
    { name: 'Reading', progress: 95, trend: '+2%', completed: 57, total: 60, color: 'bg-green-500' },
    { name: 'History', progress: 75, trend: '+12%', completed: 24, total: 32, color: 'bg-orange-500' }
  ]

  const getBadgeColor = (type) => {
    switch(type) {
      case 'gold': return 'bg-gradient-to-r from-yellow-400 to-yellow-600'
      case 'silver': return 'bg-gradient-to-r from-gray-300 to-gray-500'
      case 'bronze': return 'bg-gradient-to-r from-orange-400 to-orange-600'
      default: return 'bg-gradient-to-r from-purple-400 to-purple-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-effect rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Progress Dashboard 📊
            </h1>
            <p className="text-white/80">
              Track {selectedChild.name}'s learning journey and achievements
            </p>
          </div>
          
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <select 
              value={selectedChild.id}
              onChange={(e) => setSelectedChild(user.children.find(c => c.id === parseInt(e.target.value)))}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
            >
              {user.children.map(child => (
                <option key={child.id} value={child.id} className="bg-gray-800">
                  {child.name}
                </option>
              ))}
            </select>
            
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
            >
              <option value="week" className="bg-gray-800">This Week</option>
              <option value="month" className="bg-gray-800">This Month</option>
              <option value="quarter" className="bg-gray-800">This Quarter</option>
              <option value="year" className="bg-gray-800">This Year</option>
            </select>

            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-4 py-2 text-white transition-colors">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/70 text-sm">Overall Progress</p>
              <p className="text-2xl font-bold text-white">86%</p>
            </div>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '86%' }} />
          </div>
        </div>

        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/70 text-sm">Pods Completed</p>
              <p className="text-2xl font-bold text-white">159</p>
            </div>
          </div>
          <p className="text-green-400 text-sm">+12 this week</p>
        </div>

        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/70 text-sm">Badges Earned</p>
              <p className="text-2xl font-bold text-white">28</p>
            </div>
          </div>
          <p className="text-yellow-400 text-sm">3 new badges</p>
        </div>

        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/70 text-sm">Study Streak</p>
              <p className="text-2xl font-bold text-white">14 days</p>
            </div>
          </div>
          <p className="text-blue-400 text-sm">Keep it up!</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Progress Chart */}
        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">Subject Progress</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="week" stroke="rgba(255,255,255,0.7)" />
              <YAxis stroke="rgba(255,255,255,0.7)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: 'white'
                }}
              />
              <Bar dataKey="math" fill="#8B5CF6" radius={[2, 2, 0, 0]} />
              <Bar dataKey="science" fill="#06B6D4" radius={[2, 2, 0, 0]} />
              <Bar dataKey="reading" fill="#10B981" radius={[2, 2, 0, 0]} />
              <Bar dataKey="history" fill="#F59E0B" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Skills Radar Chart */}
        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <PieChart className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">Skills Assessment</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={skillsData}>
              <PolarGrid stroke="rgba(255,255,255,0.2)" />
              <PolarAngleAxis dataKey="skill" tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }} />
              <PolarRadiusAxis tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 10 }} />
              <Radar dataKey="score" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Subject Breakdown */}
      <div className="glass-effect rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Subject Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map((subject, index) => (
            <div key={index} className="bg-white/5 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">{subject.name}</h3>
                <span className="text-green-400 text-sm font-medium">{subject.trend}</span>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="text-3xl font-bold text-white">{subject.progress}%</div>
                <div className="text-white/70 text-sm">
                  {subject.completed}/{subject.total} pods completed
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-white/70">
                  <span>Progress</span>
                  <span>{subject.completed}/{subject.total}</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${subject.color}`}
                    style={{ width: `${subject.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="glass-effect rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Award className="w-6 h-6 text-white" />
          <h2 className="text-xl font-semibold text-white">Recent Achievements</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <div className={`w-12 h-12 ${getBadgeColor(achievement.type)} rounded-full flex items-center justify-center`}>
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold">{achievement.title}</h3>
                <p className="text-white/70 text-sm">{achievement.description}</p>
                <p className="text-white/50 text-xs">{achievement.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Progress