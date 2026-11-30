// src/components/CompatibilityScore.jsx
import React from 'react';
import { getResultTier } from '../utils/compatibilityEngine';

export default function CompatibilityScore({
  score = 0,
  size = 'lg', // 'sm' | 'md' | 'lg'
  showDetails = true
}) {
  const tier = getResultTier(score);

  // SVG circular gauge calculations
  const radius = size === 'sm' ? 32 : size === 'md' ? 48 : 64;
  const strokeWidth = size === 'sm' ? 6 : size === 'md' ? 8 : 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const dimension = (radius + strokeWidth) * 2;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex items-center justify-center">
        <svg
          width={dimension}
          height={dimension}
          className="transform -rotate-90 transition-all duration-700 ease-out"
        >
          {/* Background circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`${tier.color} transition-all duration-1000 ease-out`}
          />
        </svg>

        {/* Center Percentage Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`font-black tracking-tight ${
              size === 'sm'
                ? 'text-lg'
                : size === 'md'
                ? 'text-2xl'
                : 'text-4xl'
            } ${tier.color}`}
          >
            {score}%
          </span>
          {size !== 'sm' && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Match
            </span>
          )}
        </div>
      </div>

      {showDetails && (
        <div className="mt-4 space-y-1">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${tier.badgeClass}`}
          >
            {tier.tier}
          </span>
          <p className="text-xs text-slate-500 max-w-xs">{tier.meaning}</p>
        </div>
      )}
    </div>
  );
}
