// src/components/StatCard.jsx
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({
  title,
  value,
  subtitle,
  subtitleColor,
  icon: Icon,
  trend, // e.g. "+4.5%"
  trendType = 'positive', // 'positive' | 'negative' | 'neutral'
  badgeText,
  colorScheme = 'teal', // 'teal' | 'navy' | 'amber' | 'purple' | 'rose'
  cardBg,
  iconBg,
  compact = false,
  onClick
}) {
  const colorMap = {
    teal: {
      bg: 'bg-teal-50',
      text: 'text-teal-600',
      border: 'border-teal-100',
      ring: 'group-hover:border-teal-300'
    },
    navy: {
      bg: 'bg-slate-100',
      text: 'text-slate-800',
      border: 'border-slate-200',
      ring: 'group-hover:border-slate-400'
    },
    amber: {
      bg: 'bg-amber-50',
      text: 'text-amber-600',
      border: 'border-amber-100',
      ring: 'group-hover:border-amber-300'
    },
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-600',
      border: 'border-purple-100',
      ring: 'group-hover:border-purple-300'
    },
    rose: {
      bg: 'bg-rose-50',
      text: 'text-rose-600',
      border: 'border-rose-100',
      ring: 'group-hover:border-rose-300'
    }
  };

  const scheme = colorMap[colorScheme] || colorMap.teal;

  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border transition-all duration-200 shadow-2xs hover:shadow-xs ${
        cardBg || 'border-slate-200/90 bg-white'
      } ${compact ? 'py-2.5 px-3 sm:py-3 sm:px-3.5' : 'p-5'} ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''
      } ${scheme.ring}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 truncate">
            {title}
          </p>
          <h3
            className={`mt-0.5 tracking-tight text-slate-900 truncate font-bold ${
              compact ? 'text-sm sm:text-base' : 'text-xl sm:text-2xl'
            }`}
          >
            {value}
          </h3>

          {subtitle && (
            <p
              className={`mt-0.5 text-[10px] sm:text-[11px] font-semibold truncate ${
                subtitleColor || 'text-slate-500'
              }`}
            >
              {subtitle}
            </p>
          )}

          {trend && (
            <div className="mt-1.5 flex items-center gap-1 text-[10px] font-medium">
              {trendType === 'positive' && (
                <span className="flex items-center text-emerald-600 font-bold">
                  <TrendingUp className="mr-0.5 h-3 w-3" />
                  {trend}
                </span>
              )}
              {trendType === 'negative' && (
                <span className="flex items-center text-rose-600 font-bold">
                  <TrendingDown className="mr-0.5 h-3 w-3" />
                  {trend}
                </span>
              )}
              {trendType === 'neutral' && (
                <span className="flex items-center text-slate-500">
                  <Minus className="mr-0.5 h-3 w-3" />
                  {trend}
                </span>
              )}
              <span className="text-slate-400">vs last term</span>
            </div>
          )}
        </div>

        {Icon && (
          <div
            className={`flex shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105 ${
              compact ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-11 w-11'
            } ${iconBg || `${scheme.bg} ${scheme.text}`}`}
          >
            <Icon className={compact ? 'h-3.5 w-3.5 sm:h-4 sm:w-4' : 'h-5 w-5'} />
          </div>
        )}
      </div>

      {badgeText && (
        <div className="mt-2 border-t border-slate-100 pt-1.5">
          <span className="inline-flex items-center rounded-md bg-slate-50 px-1.5 py-0.5 text-[9px] font-medium text-slate-600">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );
}
