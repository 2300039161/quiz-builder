import React, { useState } from 'react';
import { Quiz, QuizResult } from './types/quiz';
import { useLocalStorage } from './hooks/useLocalStorage';
import { QuizDashboard } from './components/QuizDashboard';
import { QuizBuilder } from './components/QuizBuilder';
import { QuizTaker } from './components/QuizTaker';

type AppState = 'dashboard' | 'builder' | 'taker';

function App() {
  const [quizzes, setQuizzes] = useLocalStorage<Quiz[]>('quiz-builder-quizzes', []);
  const [results, setResults] = useLocalStorage<QuizResult[]>('quiz-builder-results', []);
  const [currentState, setCurrentState] = useState<AppState>('dashboard');
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);

  const handleCreateQuiz = () => {
    setSelectedQuiz(null);
    setCurrentState('builder');
  };

  const handleEditQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentState('builder');
  };

  const handleTakeQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentState('taker');
  };

  const handleDeleteQuiz = (quizId: string) => {
    setQuizzes(quizzes.filter(q => q.id !== quizId));
    setResults(results.filter(r => r.quizId !== quizId));
  };

  const handleSaveQuiz = (quiz: Quiz) => {
    if (selectedQuiz) {
      // Edit existing quiz
      setQuizzes(quizzes.map(q => q.id === quiz.id ? quiz : q));
    } else {
      // Create new quiz
      setQuizzes([...quizzes, quiz]);
    }
    setCurrentState('dashboard');
    setSelectedQuiz(null);
  };

  const handleQuizComplete = (result: QuizResult) => {
    setResults([...results, result]);
    setCurrentState('dashboard');
    setSelectedQuiz(null);
  };

  const handleCancel = () => {
    setCurrentState('dashboard');
    setSelectedQuiz(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentState === 'dashboard' && (
        <QuizDashboard
          quizzes={quizzes}
          onCreateQuiz={handleCreateQuiz}
          onEditQuiz={handleEditQuiz}
          onTakeQuiz={handleTakeQuiz}
          onDeleteQuiz={handleDeleteQuiz}
        />
      )}
      
      {currentState === 'builder' && (
        <QuizBuilder
          quiz={selectedQuiz || undefined}
          onSave={handleSaveQuiz}
          onCancel={handleCancel}
        />
      )}
      
      {currentState === 'taker' && selectedQuiz && (
        <QuizTaker
          quiz={selectedQuiz}
          onComplete={handleQuizComplete}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default App;