import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import LessonPods from './components/LessonPods'
import Progress from './components/Progress'
import Profile from './components/Profile'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [user, setUser] = useState({
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    subscription: 'Family',
    children: [
      { id: 1, name: 'Emma', age: 8, level: 3 },
      { id: 2, name: 'Luke', age: 10, level: 5 }
    ]
  })

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard user={user} />
      case 'lessons':
        return <LessonPods user={user} />
      case 'progress':
        return <Progress user={user} />
      case 'profile':
        return <Profile user={user} setUser={setUser} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <div className="min-h-screen gradient-bg">
      <div className="flex max-w-7xl mx-auto">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="animate-fadeIn">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App