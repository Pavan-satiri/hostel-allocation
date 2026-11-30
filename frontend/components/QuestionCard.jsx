// src/components/QuestionCard.jsx
import React from 'react';
import { Check, AlertCircle, Lock } from 'lucide-react';

export default function QuestionCard({
  question,
  selectedAnswer,
  onSelectAnswer,
  questionNumber
}) {
  const isDealBreaker = question.isDealBreaker;

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-7 animate-fade-in space-y-5">
      {/* Category & Section Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-700">
            {questionNumber}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {question.categoryName}
          </span>
        </div>

        {isDealBreaker && (
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-bold text-purple-700 border border-purple-200">
            <Lock className="h-3 w-3" /> Deal-Breaker
          </span>
        )}
      </div>

      {/* Question Title */}
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
          {question.question}
        </h2>
        {isDealBreaker && question.type === 'text' && (
          <p className="mt-1.5 text-xs text-slate-500">
            Your open-text answer helps identify specific personal boundaries. It is never used to automatically reject students.
          </p>
        )}
      </div>

      {/* Multiple-Choice Options */}
      {question.type === 'single' && (
        <div className="space-y-2.5">
          {question.options.map((option, idx) => {
            const isSelected = selectedAnswer === option;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectAnswer(option)}
                className={`group w-full flex items-center justify-between py-3 px-4 sm:py-3.5 sm:px-4.5 rounded-xl border text-left transition-all duration-150 focus:outline-none ${
                  isSelected
                    ? 'border-teal-400 bg-[#ccfbf1]/25 text-[#105d58] shadow-2xs ring-1 ring-teal-500/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-[#105d58] bg-[#105d58] text-white'
                        : 'border-slate-300 bg-white group-hover:border-slate-400'
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                  <span
                    className={`text-sm sm:text-[15px] font-medium leading-relaxed ${
                      isSelected ? 'text-[#105d58] font-bold' : 'text-slate-700'
                    }`}
                  >
                    {option}
                  </span>
                </div>

                <span className="text-xs font-semibold text-slate-300 group-hover:text-slate-400">
                  {String.fromCharCode(65 + idx)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Open-Text Response for Q35 */}
      {question.type === 'text' && (
        <div className="space-y-3">
          <textarea
            rows={4}
            value={selectedAnswer || ''}
            onChange={(e) => onSelectAnswer(e.target.value)}
            placeholder={question.placeholder || 'Describe any specific preferences or habits here...'}
            className="w-full rounded-xl border border-slate-200 p-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
          <div className="flex items-start gap-1.5 text-xs text-slate-400">
            <AlertCircle className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
            <span>
              This response will be visible in mutual roommate comparison reports so you can discuss boundaries beforehand.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
