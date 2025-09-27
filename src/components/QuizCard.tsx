import React from 'react';
import { Quiz } from '../types/quiz';
import { Play, Edit3, Trash2, FileText } from 'lucide-react';

interface QuizCardProps {
  quiz: Quiz;
  onTake: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function QuizCard({ quiz, onTake, onEdit, onDelete }: QuizCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{quiz.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">{quiz.description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <FileText size={16} />
              <span>{quiz.questions.length} questions</span>
            </div>
            <span>Updated {formatDate(quiz.updatedAt)}</span>
          </div>
        </div>
      </div>
      
      <div className="flex gap-2 pt-4 border-t border-gray-100">
        <button
          onClick={onTake}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Play size={16} />
          Take Quiz
        </button>
        <button
          onClick={onEdit}
          className="px-4 py-2 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          <Edit3 size={16} />
        </button>
        <button
          onClick={onDelete}
          className="px-4 py-2 border border-red-200 hover:border-red-400 text-red-600 hover:text-red-700 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}