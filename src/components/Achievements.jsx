import React from 'react';
import { Trophy, Star, Target, Zap, Award, Medal } from 'lucide-react';
import Card from './Card';
import Badge from './Badge';
import { mockUser } from '../data/mockData';

const Achievements = () => {
  const currentChild = mockUser.children[0];

  const achievements = [
    {
      id: 1,
      title: 'Math Master',
      description: 'Complete 50 math lessons with 90%+ accuracy',
      icon: Trophy,
      earned: true,
      progress: 100,
      points: 500,
      rarity: 'gold'
    },
    {
      id: 2,
      title: 'Science Explorer',
      description: 'Discover 25 science concepts',
      icon: Star,
      earned: true,
      progress: 100,
      points: 300,
      rarity: 'silver'
    },
    {
      id: 3,
      title: 'Reading Champion',
      description: 'Read 100 pages of educational content',
      icon: Award,
      earned: true,
      progress: 100,
      points: 400,
      rarity: 'gold'
    },
    {
      id: 4,
      title: 'Speed Learner',
      description: 'Complete 5 lessons in under 10 minutes each',
      icon: Zap,
      earned: false,
      progress: 60,
      points: 250,
      rarity: 'bronze'
    },
    {
      id: 5,
      title: 'Perfect Score',
      description: 'Achieve 100% on 10 different lessons',
      icon: Target,
      earned: false,
      progress: 30,
      points: 600,
      rarity: 'gold'
    },
    {
      id: 6,
      title: 'Consistent Learner',
      description: 'Study for 7 consecutive days',
      icon: Medal,
      earned: false,
      progress: 85,
      points: 200,
      rarity: 'silver'
    }
  ];

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'gold': return 'from-yellow-400 to-orange-500';
      case 'silver': return 'from-gray-300 to-gray-500';
      case 'bronze': return 'from-orange-300 to-orange-600';
      default: return 'from-gray-300 to-gray-500';
    }
  };

  const getIconBg = (rarity, earned) => {
    if (!earned) return 'bg-gray-100 text-gray-400';
    switch (rarity) {
      case 'gold': return 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white';
      case 'silver': return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
      case 'bronze': return 'bg-gradient-to-r from-orange-300 to-orange-600 text-white';
      default: return 'bg-gray-100 text-gray-400';
    }
  };

  const earnedAchievements = achievements.filter(a => a.earned);
  const inProgressAchievements = achievements.filter(a => !a.earned);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-2">Achievements</h1>
        <p className="text-xl text-white/80">Celebrate learning milestones and unlock rewards</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-textPrimary mb-1">{earnedAchievements.length}</h3>
          <p className="text-textSecondary">Achievements Earned</p>
        </Card>

        <Card className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-textPrimary mb-1">{currentChild.points}</h3>
          <p className="text-textSecondary">Total Points</p>
        </Card>

        <Card className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Medal className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-textPrimary mb-1">{currentChild.currentLevel}</h3>
          <p className="text-textSecondary">Current Level</p>
        </Card>
      </div>

      {/* Earned Achievements */}
      <Card>
        <h2 className="text-xl font-semibold text-textPrimary mb-6">Earned Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {earnedAchievements.map(achievement => (
            <div key={achievement.id} className="p-4 border border-gray-200 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getIconBg(achievement.rarity, true)}`}>
                  <achievement.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-textPrimary">{achievement.title}</h3>
                  <Badge variant="filled" className="text-xs">+{achievement.points} pts</Badge>
                </div>
              </div>
              <p className="text-sm text-textSecondary">{achievement.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <Badge className="bg-green-100 text-green-800">Completed</Badge>
                <span className="text-xs text-green-600 font-medium capitalize">{achievement.rarity}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* In Progress Achievements */}
      <Card>
        <h2 className="text-xl font-semibold text-textPrimary mb-6">In Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {inProgressAchievements.map(achievement => (
            <div key={achievement.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-all">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getIconBg(achievement.rarity, false)}`}>
                  <achievement.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-textPrimary">{achievement.title}</h3>
                  <Badge className="text-xs">+{achievement.points} pts</Badge>
                </div>
              </div>
              <p className="text-sm text-textSecondary mb-3">{achievement.description}</p>
              
              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-textSecondary mb-1">
                  <span>Progress</span>
                  <span>{achievement.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 bg-gradient-to-r ${getRarityColor(achievement.rarity)} rounded-full transition-all duration-500`}
                    style={{ width: `${achievement.progress}%` }}
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
                <span className="text-xs text-textSecondary capitalize">{achievement.rarity}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Leaderboard */}
      <Card>
        <h2 className="text-xl font-semibold text-textPrimary mb-6">Family Leaderboard</h2>
        <div className="space-y-4">
          {mockUser.children
            .sort((a, b) => b.points - a.points)
            .map((child, index) => (
              <div key={child.childId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-textPrimary">{child.name}</h3>
                    <p className="text-sm text-textSecondary">Level {child.currentLevel}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-textPrimary">{child.points} pts</p>
                  <p className="text-sm text-textSecondary">{child.badgesEarned.length} badges</p>
                </div>
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
};

export default Achievements;