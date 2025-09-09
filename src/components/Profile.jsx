import React, { useState } from 'react'
import { 
  User, 
  Settings, 
  Crown, 
  Bell, 
  Shield, 
  CreditCard,
  Plus,
  Edit,
  Trash2,
  Save
} from 'lucide-react'

const Profile = ({ user, setUser }) => {
  const [activeTab, setActiveTab] = useState('account')
  const [editingChild, setEditingChild] = useState(null)
  const [newChild, setNewChild] = useState({ name: '', age: '', learningStyle: 'visual' })

  const subscriptionPlans = [
    {
      name: 'Free Trial',
      price: '$0',
      period: '7 days',
      features: ['3 pods across 1 subject', '1 student', 'Basic progress tracking'],
      current: false
    },
    {
      name: 'Basic',
      price: '$15',
      period: 'month',
      features: ['All pods for 1 student', 'Up to 3 subjects', 'Progress reports'],
      current: false
    },
    {
      name: 'Family',
      price: '$30',
      period: 'month',
      features: ['All pods for up to 4 students', 'All subjects', 'Advanced reports'],
      current: true
    },
    {
      name: 'Premium',
      price: '$50',
      period: 'month',
      features: ['Family access', 'AI tutor sessions', 'Priority support'],
      current: false
    }
  ]

  const handleSaveChild = () => {
    if (editingChild) {
      setUser(prev => ({
        ...prev,
        children: prev.children.map(child => 
          child.id === editingChild.id ? editingChild : child
        )
      }))
      setEditingChild(null)
    }
  }

  const handleAddChild = () => {
    if (newChild.name && newChild.age) {
      const child = {
        id: Date.now(),
        name: newChild.name,
        age: parseInt(newChild.age),
        level: Math.floor(parseInt(newChild.age) / 2),
        learningStyle: newChild.learningStyle
      }
      setUser(prev => ({
        ...prev,
        children: [...prev.children, child]
      }))
      setNewChild({ name: '', age: '', learningStyle: 'visual' })
    }
  }

  const handleDeleteChild = (childId) => {
    setUser(prev => ({
      ...prev,
      children: prev.children.filter(child => child.id !== childId)
    }))
  }

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'children', label: 'Children', icon: User },
    { id: 'subscription', label: 'Subscription', icon: Crown },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-effect rounded-lg p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Profile Settings ⚙️
        </h1>
        <p className="text-white/80">
          Manage your account, children, and subscription preferences
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="glass-effect rounded-lg p-2">
        <div className="flex flex-wrap gap-2">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-primary shadow-lg'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium hidden sm:block">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="glass-effect rounded-lg p-6">
        {activeTab === 'account' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Account Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  value={user.email}
                  onChange={(e) => setUser(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all">
              Save Changes
            </button>
          </div>
        )}

        {activeTab === 'children' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">Manage Children</h2>
              <span className="text-white/70 text-sm">{user.children.length}/4 children</span>
            </div>

            {/* Existing Children */}
            <div className="space-y-4">
              {user.children.map(child => (
                <div key={child.id} className="bg-white/5 rounded-lg p-4">
                  {editingChild?.id === child.id ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input
                        type="text"
                        value={editingChild.name}
                        onChange={(e) => setEditingChild(prev => ({ ...prev, name: e.target.value }))}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                        placeholder="Name"
                      />
                      <input
                        type="number"
                        value={editingChild.age}
                        onChange={(e) => setEditingChild(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                        className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                        placeholder="Age"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveChild}
                          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Save
                        </button>
                        <button
                          onClick={() => setEditingChild(null)}
                          className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                          {child.name[0]}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{child.name}</h3>
                          <p className="text-white/70 text-sm">Age {child.age} • Level {child.level}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingChild(child)}
                          className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteChild(child.id)}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Add New Child */}
            {user.children.length < 4 && (
              <div className="bg-white/5 rounded-lg p-4 border-2 border-dashed border-white/20">
                <h3 className="text-white font-semibold mb-4">Add New Child</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <input
                    type="text"
                    value={newChild.name}
                    onChange={(e) => setNewChild(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Child's name"
                    className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                  />
                  <input
                    type="number"
                    value={newChild.age}
                    onChange={(e) => setNewChild(prev => ({ ...prev, age: e.target.value }))}
                    placeholder="Age"
                    className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                  />
                  <select
                    value={newChild.learningStyle}
                    onChange={(e) => setNewChild(prev => ({ ...prev, learningStyle: e.target.value }))}
                    className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  >
                    <option value="visual" className="bg-gray-800">Visual</option>
                    <option value="auditory" className="bg-gray-800">Auditory</option>
                    <option value="kinesthetic" className="bg-gray-800">Kinesthetic</option>
                  </select>
                  <button
                    onClick={handleAddChild}
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Add Child
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'subscription' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Subscription Plans</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {subscriptionPlans.map((plan, index) => (
                <div key={index} className={`bg-white/5 rounded-lg p-6 border-2 transition-all ${
                  plan.current ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 hover:border-white/20'
                }`}>
                  <div className="text-center mb-4">
                    {plan.current && (
                      <div className="inline-flex items-center gap-1 bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-medium mb-2">
                        <Crown className="w-3 h-3" />
                        Current Plan
                      </div>
                    )}
                    <h3 className="text-white font-semibold text-lg">{plan.name}</h3>
                    <div className="text-white/70">
                      <span className="text-2xl font-bold text-white">{plan.price}</span>
                      <span className="text-sm">/{plan.period}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="text-white/80 text-sm flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
                    plan.current
                      ? 'bg-white/10 text-white/70 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                  }`}>
                    {plan.current ? 'Current Plan' : 'Upgrade'}
                  </button>
                </div>
              ))}
            </div>

            {/* Billing Information */}
            <div className="bg-white/5 rounded-lg p-6">
              <h3 className="text-white font-semibold mb-4">Billing Information</h3>
              <div className="flex items-center gap-4">
                <CreditCard className="w-8 h-8 text-white/70" />
                <div>
                  <p className="text-white">•••• •••• •••• 4242</p>
                  <p className="text-white/70 text-sm">Expires 12/25</p>
                </div>
                <button className="ml-auto text-purple-400 hover:text-purple-300 font-medium">
                  Update
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Notification Preferences</h2>
            
            <div className="space-y-4">
              {[
                { title: 'Progress Updates', description: 'Weekly progress reports for your children' },
                { title: 'Achievement Notifications', description: 'When your child earns a new badge or completes a milestone' },
                { title: 'Lesson Reminders', description: 'Daily reminders to encourage consistent learning' },
                { title: 'New Content Alerts', description: 'Notifications about new lesson pods and features' },
                { title: 'Account Updates', description: 'Important account and billing information' }
              ].map((notification, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div>
                    <h3 className="text-white font-medium">{notification.title}</h3>
                    <p className="text-white/70 text-sm">{notification.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={index < 3} />
                    <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Security Settings</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-white font-medium mb-4">Change Password</h3>
                <div className="space-y-4">
                  <input
                    type="password"
                    placeholder="Current Password"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                  />
                  <input
                    type="password"
                    placeholder="New Password"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                  />
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                  />
                  <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h3 className="text-white font-medium mb-4">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Enable 2FA</p>
                    <p className="text-white/70 text-sm">Add an extra layer of security to your account</p>
                  </div>
                  <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Enable
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile