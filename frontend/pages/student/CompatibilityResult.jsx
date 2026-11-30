// src/pages/student/CompatibilityResult.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Users,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  Bot
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import CompatibilityScore from '../../components/CompatibilityScore';
import CompatibilityChart from '../../components/CompatibilityChart';
import DealBreakerBadge from '../../components/DealBreakerBadge';

export default function CompatibilityResult() {
  const { currentUser } = useAuth();
  const { getStudentAnswers, getTopRoommateMatches, getComparisonReport } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const myAnswers = getStudentAnswers(regNo);

  // Fetch best matching peer for demonstration report
  const matches = getTopRoommateMatches(regNo);
  const topMatch = matches[0] || null;

  const report = topMatch
    ? getComparisonReport(regNo, topMatch.student.regNo)
    : null;

  if (!myAnswers || Object.keys(myAnswers).length === 0) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">No Assessment Completed Yet</h2>
        <p className="text-sm text-slate-500">
          Complete the 35-question compatibility test to view your personal lifestyle score and roommate suggestions.
        </p>
        <Link
          to="/student/compatibility-test"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-teal-700"
        >
          Start Assessment Now <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-fade-in py-2">
      {/* Header Banner */}
      <div className="rounded-2xl border border-teal-200/90 bg-gradient-to-br from-[#EEF9F6] via-white to-emerald-50/60 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Bot className="h-3 w-3 text-[#105d58]" /> AI Compatibility Report
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Roommate Compatibility Report
          </h1>
          <p className="text-xs text-slate-600">
            Evaluated for <strong>{currentUser?.name}</strong> ({regNo}) against top matched candidate{' '}
            <strong>{topMatch?.student.name}</strong> ({topMatch?.student.regNo}).
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => navigate('/student/compatibility-test')}
            className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" /> Retake Test
          </button>
          <button
            onClick={() => navigate('/student/find-roommate')}
            className="flex items-center gap-1 rounded-full bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 transition-colors shadow-xs"
          >
            <Users className="h-3.5 w-3.5" />
            <span>Browse Top 3 Matches</span>
          </button>
        </div>
      </div>

      {/* Main Score & Category Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Overall Circular Score */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col items-center justify-center">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
            Overall Compatibility
          </h3>
          <CompatibilityScore score={report?.overallScore || 87} size="lg" />
        </div>

        {/* Right: Category Breakdown */}
        <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Category-Wise Score Breakdown (100% Weightage)
            </h3>
            <span className="text-[11px] text-slate-400 font-medium">Q1–Q30 Evaluation</span>
          </div>

          <CompatibilityChart categoryScores={report?.categoryScores || []} />
        </div>
      </div>

      {/* AI Recommendation Spotlight Box */}
      <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/70 to-emerald-50/40 p-6 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
          <Sparkles className="h-4.5 w-4.5 text-teal-600" />
          <span>Intelligent Compatibility Recommendation</span>
        </div>
        <p className="text-xs sm:text-sm text-teal-950 leading-relaxed font-normal">
          "{report?.recommendation}"
        </p>
      </div>

      {/* Shared Strengths & Potential Differences */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shared Strengths */}
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/30 p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
            <span>Shared Strengths</span>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            {report?.sharedStrengths.map((str, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Potential Differences */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50/30 p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <AlertTriangle className="h-4.5 w-4.5 text-amber-600" />
            <span>Potential Differences to Navigate</span>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            {report?.potentialDifferences.map((dif, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <span>{dif}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Deal-Breakers & Suggested Discussion Topics */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4.5 w-4.5 text-purple-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Deal-Breaker Analysis & Discussion Guide (Q31–Q35)
            </h3>
          </div>
          <span className="text-[11px] text-purple-700 font-medium bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
            Mutual Boundaries
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {report?.dealBreakers.items.slice(0, 4).map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-800">{item.title}</span>
                <DealBreakerBadge status={item.status} size="sm" />
              </div>
              <p className="text-[11px] text-slate-500">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Discussion Topics Prompt */}
        <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/80 space-y-2">
          <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <MessageSquare className="h-3.5 w-3.5 text-teal-600" /> Suggested Discussion Topics
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {report?.discussionTopics.map((top, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-teal-600 font-bold">•</span>
                <span>{top}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Navigation */}
      <div className="flex justify-between items-center pt-2">
        <Link
          to="/student/dashboard"
          className="text-xs font-semibold text-slate-500 hover:text-slate-800"
        >
          ← Return to Dashboard
        </Link>
        <div className="flex gap-3">
          <Link
            to="/student/compare-roommates"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Side-by-Side Comparison (All 35)
          </Link>
          <Link
            to="/student/find-roommate"
            className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-sm"
          >
            Find My Roommate →
          </Link>
        </div>
      </div>
    </div>
  );
}
