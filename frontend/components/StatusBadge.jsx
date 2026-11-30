// src/components/StatusBadge.jsx
import React from 'react';

const STATUS_CONFIGS = {
  // Room Statuses
  available: {
    label: 'Available',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500'
  },
  occupied: {
    label: 'Full / Occupied',
    bg: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500'
  },
  partially_occupied: {
    label: 'Partially Occupied',
    bg: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500'
  },
  maintenance: {
    label: 'Under Maintenance',
    bg: 'bg-slate-100 text-slate-700 border-slate-300',
    dot: 'bg-slate-500'
  },

  // General & Application Statuses
  Approved: {
    label: 'Approved',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500'
  },
  Pending: {
    label: 'Pending Approval',
    bg: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500'
  },
  'Under Review': {
    label: 'Under Review',
    bg: 'bg-sky-50 text-sky-700 border-sky-200',
    dot: 'bg-sky-500'
  },
  'Draft Allocated': {
    label: 'Draft Allocated',
    bg: 'bg-purple-50 text-purple-700 border-purple-200',
    dot: 'bg-purple-500'
  },
  Rejected: {
    label: 'Rejected',
    bg: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500'
  },
  Submitted: {
    label: 'Submitted',
    bg: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-500'
  },
  Completed: {
    label: 'Completed',
    bg: 'bg-teal-50 text-teal-700 border-teal-200',
    dot: 'bg-teal-500'
  },
  Cancelled: {
    label: 'Cancelled',
    bg: 'bg-slate-100 text-slate-600 border-slate-200',
    dot: 'bg-slate-400'
  },

  // Complaint Statuses
  Assigned: {
    label: 'Staff Assigned',
    bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-500'
  },
  'In Progress': {
    label: 'In Progress',
    bg: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500'
  },
  Resolved: {
    label: 'Resolved',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500'
  },

  // Payment Statuses
  Paid: {
    label: 'Paid (Settled)',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500'
  },
  Overdue: {
    label: 'Overdue',
    bg: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500'
  },

  // Mutual Match Statuses
  'Mutual Match Confirmed': {
    label: 'Mutual Match Confirmed',
    bg: 'bg-teal-50 text-teal-700 border-teal-300',
    dot: 'bg-teal-600'
  },
  'Request Sent': {
    label: 'Request Sent',
    bg: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-500'
  },
  'Request Received': {
    label: 'Request Received',
    bg: 'bg-violet-50 text-violet-700 border-violet-200',
    dot: 'bg-violet-500'
  },
  Suggested: {
    label: 'Suggested Match',
    bg: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400'
  },
  Declined: {
    label: 'Declined',
    bg: 'bg-rose-50 text-rose-600 border-rose-200',
    dot: 'bg-rose-400'
  },
  Accepted: {
    label: 'Accepted',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500'
  },

  // Visitor Status
  'Checked In': {
    label: 'Checked In',
    bg: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500'
  },
  'Checked Out': {
    label: 'Checked Out',
    bg: 'bg-slate-100 text-slate-600 border-slate-200',
    dot: 'bg-slate-400'
  }
};

export default function StatusBadge({ status, customLabel, size = 'md' }) {
  const config = STATUS_CONFIGS[status] || {
    label: status || 'Unknown',
    bg: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-400'
  };

  const sizeClasses = size === 'sm' 
    ? 'px-2 py-0.5 text-xs' 
    : 'px-2.5 py-1 text-xs font-medium';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${config.bg} ${sizeClasses} transition-colors`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot} animate-pulse`} />
      <span>{customLabel || config.label}</span>
    </span>
  );
}
