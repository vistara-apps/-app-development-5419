import React, { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation?: string;
}

interface AdaptiveQuestionProps {
  question: Question;
  variant?: 'multipleChoice' | 'shortAnswer' | 'quiz';
  onAnswer: (questionId: string, answer: string | number, isCorrect: boolean) => void;
}

export function AdaptiveQuestion({ question, variant = 'multipleChoice', onAnswer }: AdaptiveQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | number>('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    const correct = selectedAnswer === question.correctAnswer;
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(question.id, selectedAnswer, correct);
  };

  const renderMultipleChoice = () => (
    <div className="space-y-3">
      {question.options?.map((option, index) => (
        <button
          key={index}
          onClick={() => !submitted && setSelectedAnswer(option)}
          disabled={submitted}
          className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
            submitted
              ? option === question.correctAnswer
                ? 'border-green-500 bg-green-50 text-green-800'
                : option === selectedAnswer && !isCorrect
                ? 'border-red-500 bg-red-50 text-red-800'
                : 'border-gray-200 bg-gray-50'
              : selectedAnswer === option
              ? 'border-primary bg-blue-50 text-primary'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span>{option}</span>
            {submitted && option === question.correctAnswer && (
              <CheckCircle className="w-5 h-5 text-green-600" />
            )}
            {submitted && option === selectedAnswer && !isCorrect && (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
          </div>
        </button>
      ))}
    </div>
  );

  const renderShortAnswer = () => (
    <div>
      <textarea
        value={selectedAnswer as string}
        onChange={(e) => !submitted && setSelectedAnswer(e.target.value)}
        disabled={submitted}
        placeholder="Type your answer here..."
        className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none"
        rows={4}
      />
    </div>
  );

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <h3 className="text-xl font-semibold text-textPrimary mb-6">
        {question.question}
      </h3>

      {variant === 'multipleChoice' && renderMultipleChoice()}
      {variant === 'shortAnswer' && renderShortAnswer()}

      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!selectedAnswer}
          className="w-full mt-6 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      )}

      {submitted && question.explanation && (
        <div className={`mt-6 p-4 rounded-lg ${
          isCorrect ? 'bg-green-50 border border-green-200' : 'bg-blue-50 border border-blue-200'
        }`}>
          <p className="text-sm">
            <strong>Explanation:</strong> {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
}