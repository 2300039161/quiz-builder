import React, { useState } from 'react';
import { Quiz } from '../types/quiz';
import { QuizCard } from './QuizCard';
import { Plus, Search, BookOpen } from 'lucide-react';

interface QuizDashboardProps {
  quizzes: Quiz[];
  onCreateQuiz: () => void;
  onEditQuiz: (quiz: Quiz) => void;
  onTakeQuiz: (quiz: Quiz) => void;
  onDeleteQuiz: (quizId: string) => void;
}

export function QuizDashboard({ 
  quizzes, 
  onCreateQuiz, 
  onEditQuiz, 
  onTakeQuiz, 
  onDeleteQuiz 
}: QuizDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredQuizzes = quizzes.filter(quiz =>
    quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    quiz.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Builder</h1>
          <p className="text-gray-600">Create, manage, and take quizzes for your CI/CD project</p>
        </div>
        <button
          onClick={onCreateQuiz}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
        >
          <Plus size={20} />
          Create Quiz
        </button>
      </div>

      {quizzes.length > 0 && (
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search quizzes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            />
          </div>
        </div>
      )}

      {filteredQuizzes.length === 0 && quizzes.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="mx-auto text-gray-400 mb-4" size={64} />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No quizzes yet</h3>
          <p className="text-gray-600 mb-6">
            Create your first quiz to get started with assessments and training.
          </p>
          <button
            onClick={onCreateQuiz}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 inline-flex items-center gap-2"
          >
            <Plus size={20} />
            Create Your First Quiz
          </button>
        </div>
      ) : filteredQuizzes.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600">No quizzes match your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuizzes.map(quiz => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              onTake={() => onTakeQuiz(quiz)}
              onEdit={() => onEditQuiz(quiz)}
              onDelete={() => {
                if (window.confirm('Are you sure you want to delete this quiz?')) {
                  onDeleteQuiz(quiz.id);
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}