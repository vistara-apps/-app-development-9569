import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import LessonPods from './components/LessonPods';
import Progress from './components/Progress';
import Achievements from './components/Achievements';
import LessonPlayer from './components/LessonPlayer';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentLesson, setCurrentLesson] = useState(null);

  const handleStartLesson = (lesson) => {
    setCurrentLesson(lesson);
  };

  const handleCompleteLesson = (score) => {
    console.log(`Lesson completed with score: ${score}%`);
    // Update lesson progress in real app
    setCurrentLesson(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'lessons':
        return <LessonPods onStartLesson={handleStartLesson} />;
      case 'progress':
        return <Progress />;
      case 'achievements':
        return <Achievements />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="App">
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </AppShell>

      {currentLesson && (
        <LessonPlayer
          lesson={currentLesson}
          onClose={() => setCurrentLesson(null)}
          onComplete={handleCompleteLesson}
        />
      )}
    </div>
  );
}

export default App;