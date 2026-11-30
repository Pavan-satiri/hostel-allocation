// src/components/CompatibilityProgress.jsx
import React from 'react';
import { Sparkles, Moon, Sparkle, Users, MessageSquare, BookOpen, ShieldAlert } from 'lucide-react';

const CATEGORY_ICONS = {
  cat_personality: Sparkles,
  cat_sleeping: Moon,
  cat_cleanliness: Sparkle,
  cat_social: Users,
  cat_communication: MessageSquare,
  cat_study: BookOpen,
  cat_dealbreakers: ShieldAlert
};

export default function CompatibilityProgress({
  currentQuestionIndex,
  totalQuestions = 35,
  currentCategory
}) {
  const currentNum = currentQuestionIndex + 1;
  const progressPercent = Math.round((currentNum / totalQuestions) * 100);
  const Icon = CATEGORY_ICONS[currentCategory?.id] || Sparkles;

  return (
    <div className="w-full space-y-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        {/* Category Pill */}
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-teal-700 border border-teal-200/70">
            <Icon className="h-4 w-4" />
          </span>
          <div>
            <span className="text-slate-400 text-[10px] uppercase tracking-wider block">Focus Area</span>
            <span className="text-slate-800 font-bold text-sm">{currentCategory?.name || 'Assessment'}</span>
          </div>
        </div>

        {/* Question Counter & Progress % */}
        <div className="text-right">
          <span className="text-teal-700 font-bold text-sm">
            Question {currentNum} <span className="text-slate-400 font-normal">/ {totalQuestions}</span>
            <span className="ml-2 inline-block rounded-full bg-[#ccfbf1] px-2.5 py-0.5 text-xs text-[#105d58] font-bold border border-[#99f6e4]">
              {progressPercent}%
            </span>
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Category Indicator Markers */}
      <div className="hidden sm:flex justify-between text-xs text-slate-400 pt-1 border-t border-slate-100">
        <span className={currentNum <= 5 ? 'text-teal-700 font-bold' : ''}>1. Personality</span>
        <span className={currentNum >= 6 && currentNum <= 10 ? 'text-teal-700 font-bold' : ''}>2. Routine</span>
        <span className={currentNum >= 11 && currentNum <= 15 ? 'text-teal-700 font-bold' : ''}>3. Cleanliness</span>
        <span className={currentNum >= 16 && currentNum <= 20 ? 'text-teal-700 font-bold' : ''}>4. Social</span>
        <span className={currentNum >= 21 && currentNum <= 25 ? 'text-teal-700 font-bold' : ''}>5. Communication</span>
        <span className={currentNum >= 26 && currentNum <= 30 ? 'text-teal-700 font-bold' : ''}>6. Study</span>
        <span className={currentNum >= 31 ? 'text-purple-700 font-bold' : ''}>Deal-Breakers</span>
      </div>
    </div>
  );
}
