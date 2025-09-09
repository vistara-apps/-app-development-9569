import React, { useState } from 'react'
import { 
  Play, 
  Clock, 
  Star, 
  Trophy, 
  BookOpen, 
  Brain,
  Target,
  Zap,
  Filter,
  Search
} from 'lucide-react'

const LessonPods = ({ user }) => {
  const [selectedChild, setSelectedChild] = useState(user.children[0])
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const subjects = ['all', 'Math', 'Science', 'Reading', 'History', 'Art']
  
  const lessonPods = [
    {
      id: 1,
      title: 'Fraction Adventures',
      subject: 'Math',
      difficulty: 'Beginner',
      duration: '15 min',
      points: 150,
      completed: false,
      progress: 0,
      description: 'Learn fractions through fun visual exercises and games.',
      aiRecommended: true
    },
    {
      id: 2,
      title: 'Solar System Explorer',
      subject: 'Science',
      difficulty: 'Intermediate',
      duration: '20 min',
      points: 200,
      completed: true,
      progress: 100,
      description: 'Journey through space and discover the planets.',
      aiRecommended: false
    },
    {
      id: 3,
      title: 'Story Building Blocks',
      subject: 'Reading',
      difficulty: 'Beginner',
      duration: '12 min',
      points: 120,
      completed: false,
      progress: 60,
      description: 'Create your own stories with interactive elements.',
      aiRecommended: true
    },
    {
      id: 4,
      title: 'Ancient Egypt Mysteries',
      subject: 'History',
      difficulty: 'Advanced',
      duration: '25 min',
      points: 250,
      completed: false,
      progress: 0,
      description: 'Uncover the secrets of ancient Egyptian civilization.',
      aiRecommended: false
    },
    {
      id: 5,
      title: 'Color Theory Magic',
      subject: 'Art',
      difficulty: 'Beginner',
      duration: '18 min',
      points: 180,
      completed: false,
      progress: 30,
      description: 'Explore colors and create beautiful digital art.',
      aiRecommended: true
    },
    {
      id: 6,
      title: 'Number Patterns',
      subject: 'Math',
      difficulty: 'Intermediate',
      duration: '16 min',
      points: 160,
      completed: true,
      progress: 100,
      description: 'Discover mathematical patterns in nature and art.',
      aiRecommended: false
    }
  ]

  const filteredPods = lessonPods.filter(pod => {
    const matchesSubject = selectedSubject === 'all' || pod.subject === selectedSubject
    const matchesSearch = pod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pod.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSubject && matchesSearch
  })

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-500'
      case 'Intermediate': return 'bg-yellow-500'
      case 'Advanced': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getSubjectIcon = (subject) => {
    switch(subject) {
      case 'Math': return '🔢'
      case 'Science': return '🔬'
      case 'Reading': return '📚'
      case 'History': return '🏛️'
      case 'Art': return '🎨'
      default: return '📖'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-effect rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Lesson Pods ✨
            </h1>
            <p className="text-white/80">
              AI-curated microlearning adventures for {selectedChild.name}
            </p>
          </div>
          
          {/* Child Selector */}
          <div className="flex items-center gap-3">
            <span className="text-white/70 text-sm">Learning for:</span>
            <select 
              value={selectedChild.id}
              onChange={(e) => setSelectedChild(user.children.find(c => c.id === parseInt(e.target.value)))}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
            >
              {user.children.map(child => (
                <option key={child.id} value={child.id} className="bg-gray-800">
                  {child.name} (Level {child.level})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="glass-effect rounded-lg p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
            <input
              type="text"
              placeholder="Search lesson pods..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          {/* Subject Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-white/70" />
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white"
            >
              {subjects.map(subject => (
                <option key={subject} value={subject} className="bg-gray-800">
                  {subject === 'all' ? 'All Subjects' : subject}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="glass-effect rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-6 h-6 text-purple-400" />
          <h2 className="text-xl font-semibold text-white">AI Recommendations for {selectedChild.name}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPods.filter(pod => pod.aiRecommended).slice(0, 3).map(pod => (
            <div key={pod.id} className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg p-4 border border-purple-400/30">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-400 text-sm font-medium">AI Recommended</span>
              </div>
              <h3 className="text-white font-semibold mb-1">{pod.title}</h3>
              <p className="text-white/70 text-sm">{pod.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson Pods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPods.map(pod => (
          <div key={pod.id} className="glass-effect rounded-lg p-6 hover:bg-white/15 transition-all duration-300 animate-slideUp">
            {/* Pod Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{getSubjectIcon(pod.subject)}</div>
                <div>
                  <h3 className="text-white font-semibold text-lg">{pod.title}</h3>
                  <p className="text-white/70 text-sm">{pod.subject}</p>
                </div>
              </div>
              {pod.aiRecommended && (
                <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-full">
                  <Brain className="w-3 h-3 text-yellow-400" />
                  <span className="text-yellow-400 text-xs font-medium">AI</span>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-white/80 text-sm mb-4">{pod.description}</p>

            {/* Pod Meta */}
            <div className="flex items-center gap-4 mb-4 text-sm text-white/70">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{pod.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>{pod.points} pts</span>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs text-white ${getDifficultyColor(pod.difficulty)}`}>
                {pod.difficulty}
              </div>
            </div>

            {/* Progress Bar */}
            {pod.progress > 0 && (
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white/70 text-sm">Progress</span>
                  <span className="text-white/70 text-sm">{pod.progress}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${pod.progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Action Button */}
            <button className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
              pod.completed 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : pod.progress > 0
                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
            }`}>
              {pod.completed ? (
                <>
                  <Trophy className="w-5 h-5" />
                  Completed
                </>
              ) : pod.progress > 0 ? (
                <>
                  <Play className="w-5 h-5" />
                  Continue
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Start Pod
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredPods.length === 0 && (
        <div className="glass-effect rounded-lg p-12 text-center">
          <BookOpen className="w-16 h-16 text-white/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No lesson pods found</h3>
          <p className="text-white/70">Try adjusting your search terms or filters.</p>
        </div>
      )}
    </div>
  )
}

export default LessonPods