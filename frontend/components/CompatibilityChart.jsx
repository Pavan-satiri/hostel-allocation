// src/components/CompatibilityChart.jsx
import React from 'react';

export default function CompatibilityChart({ categoryScores = [] }) {
  if (!categoryScores || categoryScores.length === 0) {
    return <div className="text-xs text-slate-400">No category breakdown available</div>;
  }

  const getBarColor = (score) => {
    if (score >= 85) return 'bg-emerald-500';
    if (score >= 70) return 'bg-teal-500';
    if (score >= 55) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="space-y-4">
      {categoryScores.map((cat) => {
        const score = cat.rawScore !== undefined ? cat.rawScore : 0;
        const barColor = getBarColor(score);

        return (
          <div key={cat.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{cat.name}</span>
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                  {cat.percentageWeight}% Weight
                </span>
              </div>
              <span className="font-bold text-slate-900">{score}%</span>
            </div>

            {/* Horizontal progress bar */}
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
