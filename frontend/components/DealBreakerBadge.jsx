// src/components/DealBreakerBadge.jsx
import React from 'react';
import { AlertTriangle, CheckCircle2, HelpCircle, ShieldCheck } from 'lucide-react';

export default function DealBreakerBadge({ status, size = 'md' }) {
  const configs = {
    Aligned: {
      label: 'Aligned Preference',
      icon: CheckCircle2,
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    Negotiable: {
      label: 'Negotiable / Flexible',
      icon: ShieldCheck,
      badge: 'bg-teal-50 text-teal-700 border-teal-200'
    },
    'Needs Discussion': {
      label: 'Needs Discussion',
      icon: AlertTriangle,
      badge: 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse'
    },
    'Personal Note': {
      label: 'Personal Note',
      icon: HelpCircle,
      badge: 'bg-purple-50 text-purple-700 border-purple-200'
    }
  };

  const current = configs[status] || configs.Negotiable;
  const Icon = current.icon;

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${current.badge} ${sizeClasses}`}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{current.label}</span>
    </span>
  );
}
