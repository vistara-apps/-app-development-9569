import React from 'react'
import { 
  Home, 
  BookOpen, 
  TrendingUp, 
  User, 
  Settings, 
  Star,
  Crown
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab, user }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'lessons', label: 'Lesson Pods', icon: BookOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="w-64 lg:w-72 p-4 sm:p-6">
      <div className="glass-effect rounded-lg p-6 h-full">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">EduPods</h1>
            <p className="text-xs text-white/70">AI Learning</p>
          </div>
        </div>

        {/* User Info */}
        <div className="mb-8 p-4 bg-white/10 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-medium">{user.name}</p>
              <div className="flex items-center gap-1">
                <Crown className="w-3 h-3 text-yellow-400" />
                <span className="text-xs text-white/70">{user.subscription}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-white text-primary shadow-lg' 
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Children Quick Access */}
        <div className="mt-8">
          <h3 className="text-white/70 text-sm font-medium mb-3">Quick Access</h3>
          <div className="space-y-2">
            {user.children.map((child) => (
              <div key={child.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {child.name[0]}
                </div>
                <div>
                  <p className="text-white text-sm">{child.name}</p>
                  <p className="text-white/60 text-xs">Level {child.level}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar