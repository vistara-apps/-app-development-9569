import React from 'react';
import { Clock, Star, Play } from 'lucide-react';
import Card from './Card';
import Badge from './Badge';

const LessonCard = ({ lesson, onStart }) => {
  const { title, subject, gradeLevel, estimatedTime, difficultyLevel, isCompleted, score } = lesson;

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card variant="interactive" onClick={() => onStart(lesson)}>
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-textPrimary mb-2">{title}</h3>
            <p className="text-textSecondary text-sm">{subject} • {gradeLevel} Grade</p>
          </div>
          {isCompleted && (
            <div className="flex items-center space-x-1 text-green-600">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">{score}%</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={getDifficultyColor(difficultyLevel)}>
            {difficultyLevel}
          </Badge>
          <Badge>
            <Clock className="w-3 h-3 mr-1" />
            {estimatedTime}
          </Badge>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="text-sm text-textSecondary">
            {isCompleted ? 'Completed' : 'Not started'}
          </div>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-all">
            <Play className="w-4 h-4" />
            <span>{isCompleted ? 'Review' : 'Start'}</span>
          </button>
        </div>
      </div>
    </Card>
  );
};

export default LessonCard;