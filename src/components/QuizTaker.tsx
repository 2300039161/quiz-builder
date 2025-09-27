import React, { useState } from 'react';
import { Quiz, QuizResult } from '../types/quiz';
import { ArrowLeft, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface QuizTakerProps {
  quiz: Quiz;
  onComplete: (result: QuizResult) => void;
  onCancel: () => void;
}

export function QuizTaker({ quiz, onComplete, onCancel }: QuizTakerProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);

  const handleAnswerSelect = (questionId: string, answerId: string) => {
    setAnswers({ ...answers, [questionId]: answerId });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    let score = 0;
    quiz.questions.forEach(question => {
      const selectedAnswerId = answers[question.id];
      const selectedAnswer = question.answers.find(a => a.id === selectedAnswerId);
      if (selectedAnswer?.isCorrect) {
        score++;
      }
    });

    const quizResult: QuizResult = {
      id: Date.now().toString(),
      quizId: quiz.id,
      score,
      totalQuestions: quiz.questions.length,
      answers,
      completedAt: new Date().toISOString()
    };

    setResult(quizResult);
    setShowResults(true);
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setResult(null);
  };

  const handleFinish = () => {
    if (result) {
      onComplete(result);
    }
  };

  if (showResults && result) {
    const percentage = Math.round((result.score / result.totalQuestions) * 100);
    
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="mb-6">
            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${
              percentage >= 70 ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {percentage >= 70 ? (
                <CheckCircle className="text-green-600" size={40} />
              ) : (
                <XCircle className="text-red-600" size={40} />
              )}
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Quiz Complete!
            </h2>
            <p className="text-gray-600">
              You scored {result.score} out of {result.totalQuestions} questions correctly
            </p>
          </div>

          <div className="mb-8">
            <div className="text-5xl font-bold mb-2" style={{
              color: percentage >= 70 ? '#059669' : '#DC2626'
            }}>
              {percentage}%
            </div>
            <div className={`inline-flex px-4 py-2 rounded-full text-sm font-medium ${
              percentage >= 70 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {percentage >= 70 ? 'Passed' : 'Failed'}
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {quiz.questions.map((question, index) => {
              const selectedAnswerId = answers[question.id];
              const selectedAnswer = question.answers.find(a => a.id === selectedAnswerId);
              const correctAnswer = question.answers.find(a => a.isCorrect);
              const isCorrect = selectedAnswer?.isCorrect || false;

              return (
                <div key={question.id} className="text-left p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className={`mt-1 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                      {isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-2">
                        {index + 1}. {question.text}
                      </p>
                      <div className="space-y-1 text-sm">
                        <p className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                          Your answer: {selectedAnswer?.text || 'No answer selected'}
                        </p>
                        {!isCorrect && (
                          <p className="text-green-600">
                            Correct answer: {correctAnswer?.text}
                          </p>
                        )}
                        {question.explanation && (
                          <p className="text-gray-600 italic mt-2">
                            {question.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handleRetake}
              className="px-6 py-3 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <RotateCcw size={18} />
              Retake Quiz
            </button>
            <button
              onClick={handleFinish}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
            >
              Finish
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const selectedAnswerId = answers[question.id];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
          <p className="text-gray-600">
            Question {currentQuestion + 1} of {quiz.questions.length}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {question.text}
        </h2>

        <div className="space-y-3 mb-8">
          {question.answers.map((answer) => (
            <label
              key={answer.id}
              className={`block p-4 border rounded-lg cursor-pointer transition-colors duration-200 ${
                selectedAnswerId === answer.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="answer"
                  value={answer.id}
                  checked={selectedAnswerId === answer.id}
                  onChange={() => handleAnswerSelect(question.id, answer.id)}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-900">{answer.text}</span>
              </div>
            </label>
          ))}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={!selectedAnswerId}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === quiz.questions.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}