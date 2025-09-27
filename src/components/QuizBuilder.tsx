import React, { useState } from 'react';
import { Quiz, Question, Answer } from '../types/quiz';
import { Plus, Minus, ArrowLeft, Save, Trash2 } from 'lucide-react';

interface QuizBuilderProps {
  quiz?: Quiz;
  onSave: (quiz: Quiz) => void;
  onCancel: () => void;
}

export function QuizBuilder({ quiz, onSave, onCancel }: QuizBuilderProps) {
  const [title, setTitle] = useState(quiz?.title || '');
  const [description, setDescription] = useState(quiz?.description || '');
  const [questions, setQuestions] = useState<Question[]>(quiz?.questions || []);

  const addQuestion = () => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      text: '',
      answers: [
        { id: Date.now().toString(), text: '', isCorrect: true },
        { id: (Date.now() + 1).toString(), text: '', isCorrect: false }
      ]
    };
    setQuestions([...questions, newQuestion]);
  };

  const removeQuestion = (questionId: string) => {
    setQuestions(questions.filter(q => q.id !== questionId));
  };

  const updateQuestion = (questionId: string, updates: Partial<Question>) => {
    setQuestions(questions.map(q => 
      q.id === questionId ? { ...q, ...updates } : q
    ));
  };

  const addAnswer = (questionId: string) => {
    const newAnswer: Answer = {
      id: Date.now().toString(),
      text: '',
      isCorrect: false
    };
    
    updateQuestion(questionId, {
      answers: [...(questions.find(q => q.id === questionId)?.answers || []), newAnswer]
    });
  };

  const removeAnswer = (questionId: string, answerId: string) => {
    const question = questions.find(q => q.id === questionId);
    if (question && question.answers.length > 2) {
      updateQuestion(questionId, {
        answers: question.answers.filter(a => a.id !== answerId)
      });
    }
  };

  const updateAnswer = (questionId: string, answerId: string, updates: Partial<Answer>) => {
    const question = questions.find(q => q.id === questionId);
    if (question) {
      updateQuestion(questionId, {
        answers: question.answers.map(a =>
          a.id === answerId ? { ...a, ...updates } : a
        )
      });
    }
  };

  const setCorrectAnswer = (questionId: string, correctAnswerId: string) => {
    const question = questions.find(q => q.id === questionId);
    if (question) {
      updateQuestion(questionId, {
        answers: question.answers.map(a => ({
          ...a,
          isCorrect: a.id === correctAnswerId
        }))
      });
    }
  };

  const handleSave = () => {
    if (!title.trim() || questions.length === 0) {
      alert('Please provide a title and at least one question');
      return;
    }

    const validQuestions = questions.every(q => 
      q.text.trim() && 
      q.answers.length >= 2 && 
      q.answers.every(a => a.text.trim()) &&
      q.answers.some(a => a.isCorrect)
    );

    if (!validQuestions) {
      alert('Please ensure all questions have text, at least 2 answers, and one correct answer');
      return;
    }

    const savedQuiz: Quiz = {
      id: quiz?.id || Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      questions,
      createdAt: quiz?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(savedQuiz);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {quiz ? 'Edit Quiz' : 'Create New Quiz'}
        </h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quiz Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter quiz title..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter quiz description..."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none"
            />
          </div>
        </div>
      </div>

      <div className="space-y-6 mb-6">
        {questions.map((question, questionIndex) => (
          <div key={question.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Question {questionIndex + 1}
              </h3>
              <button
                onClick={() => removeQuestion(question.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="mb-4">
              <textarea
                value={question.text}
                onChange={(e) => updateQuestion(question.id, { text: e.target.value })}
                placeholder="Enter your question..."
                rows={2}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none"
              />
            </div>

            <div className="space-y-3 mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Answers (select the correct one)
              </label>
              {question.answers.map((answer, answerIndex) => (
                <div key={answer.id} className="flex items-center gap-3">
                  <input
                    type="radio"
                    name={`correct-${question.id}`}
                    checked={answer.isCorrect}
                    onChange={() => setCorrectAnswer(question.id, answer.id)}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={answer.text}
                    onChange={(e) => updateAnswer(question.id, answer.id, { text: e.target.value })}
                    placeholder={`Answer ${answerIndex + 1}...`}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  />
                  {question.answers.length > 2 && (
                    <button
                      onClick={() => removeAnswer(question.id, answer.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <Minus size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => addAnswer(question.id)}
                className="px-3 py-2 text-blue-600 border border-blue-200 hover:border-blue-400 rounded-lg transition-colors duration-200 flex items-center gap-2 text-sm"
              >
                <Plus size={16} />
                Add Answer
              </button>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Explanation (optional)
              </label>
              <textarea
                value={question.explanation || ''}
                onChange={(e) => updateQuestion(question.id, { explanation: e.target.value })}
                placeholder="Explain why this answer is correct..."
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none text-sm"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={addQuestion}
          className="px-4 py-2 text-blue-600 border border-blue-200 hover:border-blue-400 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          <Plus size={18} />
          Add Question
        </button>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 flex items-center gap-2"
          >
            <Save size={18} />
            Save Quiz
          </button>
        </div>
      </div>
    </div>
  );
}