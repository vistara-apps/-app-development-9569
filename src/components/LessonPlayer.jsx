import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Check, Brain } from 'lucide-react';
import Card from './Card';

const LessonPlayer = ({ lesson, onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [aiPersonalization, setAiPersonalization] = useState('');

  // Mock lesson content
  const lessonSteps = [
    {
      type: 'introduction',
      title: 'Welcome to Fractions!',
      content: 'Let\'s explore how fractions work in everyday life. A fraction represents a part of a whole.',
      image: '🍕'
    },
    {
      type: 'question',
      title: 'Practice Question',
      content: 'If you have a pizza cut into 8 slices and you eat 3 slices, what fraction of the pizza did you eat?',
      options: ['1/8', '3/8', '5/8', '3/5'],
      correct: 1,
      explanation: 'Correct! You ate 3 out of 8 slices, which is 3/8 of the pizza.'
    },
    {
      type: 'question',
      title: 'Challenge Question',
      content: 'Which fraction is larger: 1/2 or 3/4?',
      options: ['1/2', '3/4', 'They are equal', 'Cannot determine'],
      correct: 1,
      explanation: 'Great! 3/4 (0.75) is larger than 1/2 (0.5).'
    }
  ];

  const currentStepData = lessonSteps[currentStep];

  useEffect(() => {
    // Simulate AI personalization
    setAiPersonalization('Based on your previous performance, this lesson is adjusted to your learning pace.');
  }, []);

  const handleAnswer = (answerIndex) => {
    if (currentStepData.type === 'question') {
      setUserAnswer(answerIndex);
      setShowFeedback(true);
      
      if (answerIndex === currentStepData.correct) {
        setScore(score + 25);
      }
    }
  };

  const nextStep = () => {
    if (currentStep < lessonSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      setShowFeedback(false);
      setUserAnswer('');
    } else {
      // Lesson complete
      onComplete(score);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowFeedback(false);
      setUserAnswer('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-modal max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-xl font-semibold text-textPrimary">{lesson.title}</h2>
              <p className="text-textSecondary text-sm">{lesson.subject} • Step {currentStep + 1} of {lessonSteps.length}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-textSecondary">Score</p>
              <p className="text-lg font-semibold text-primary">{score}%</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / lessonSteps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* AI Personalization Notice */}
        <div className="px-6 py-3 bg-blue-50 border-l-4 border-blue-400">
          <div className="flex items-center space-x-2">
            <Brain className="w-4 h-4 text-blue-600" />
            <p className="text-sm text-blue-800">{aiPersonalization}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 240px)' }}>
          <Card>
            <div className="text-center mb-6">
              {currentStepData.image && (
                <div className="text-6xl mb-4">{currentStepData.image}</div>
              )}
              <h3 className="text-2xl font-semibold text-textPrimary mb-4">
                {currentStepData.title}
              </h3>
              <p className="text-lg text-textSecondary leading-relaxed">
                {currentStepData.content}
              </p>
            </div>

            {currentStepData.type === 'question' && (
              <div className="space-y-3">
                {currentStepData.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showFeedback}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      showFeedback
                        ? index === currentStepData.correct
                          ? 'border-green-500 bg-green-50 text-green-800'
                          : index === userAnswer && index !== currentStepData.correct
                          ? 'border-red-500 bg-red-50 text-red-800'
                          : 'border-gray-200 bg-gray-50'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        showFeedback && index === currentStepData.correct
                          ? 'border-green-500 bg-green-500'
                          : 'border-gray-300'
                      }`}>
                        {showFeedback && index === currentStepData.correct && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                ))}

                {showFeedback && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <p className="text-blue-800">{currentStepData.explanation}</p>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center space-x-2 px-4 py-2 text-textSecondary hover:text-textPrimary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex space-x-2">
            {lessonSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index <= currentStep ? 'bg-purple-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextStep}
            disabled={currentStepData.type === 'question' && !showFeedback}
            className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <span>{currentStep === lessonSteps.length - 1 ? 'Complete' : 'Next'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonPlayer;