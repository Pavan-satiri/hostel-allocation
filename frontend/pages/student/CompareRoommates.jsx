// src/pages/student/CompareRoommates.jsx
import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Columns,
  Filter,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ShieldAlert,
  ChevronDown,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { DEMO_STUDENTS, getStudentByRegNo } from '../../data/students';
import { COMPATIBILITY_QUESTIONS, CATEGORIES } from '../../data/compatibilityQuestions';
import { calculateQuestionSimilarity } from '../../utils/compatibilityEngine';
import DealBreakerBadge from '../../components/DealBreakerBadge';

export default function CompareRoommates() {
  const { currentUser } = useAuth();
  const { getStudentAnswers, getComparisonReport } = useApp();
  const [searchParams] = useSearchParams();

  const regNoA = currentUser?.regNo || '12400002';
  const targetFromUrl = searchParams.get('target');

  // Candidate selection
  const candidates = DEMO_STUDENTS.filter((s) => s.regNo !== regNoA);
  const [selectedRegNoB, setSelectedRegNoB] = useState(
    targetFromUrl || (candidates[0] ? candidates[0].regNo : '12400006')
  );

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  const studentA = getStudentByRegNo(regNoA) || DEMO_STUDENTS[1];
  const studentB = getStudentByRegNo(selectedRegNoB) || candidates[0];

  const answersA = getStudentAnswers(regNoA);
  const answersB = getStudentAnswers(selectedRegNoB);

  const report = getComparisonReport(regNoA, selectedRegNoB);

  // Filter questions
  const filteredQuestions = COMPATIBILITY_QUESTIONS.filter((q) => {
    if (selectedCategoryFilter === 'all') return true;
    if (selectedCategoryFilter === 'dealbreakers') return q.isDealBreaker;
    return q.categoryId === selectedCategoryFilter;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in py-2">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <Link
            to="/student/find-roommate"
            className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Roommate Matches
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Columns className="h-6 w-6 text-teal-600" />
            Side-by-Side Roommate Comparison
          </h1>
          <p className="text-xs text-slate-500">
            Compare complete 35-question answers, category alignments, and personal deal-breakers.
          </p>
        </div>

        {/* Candidate Selector Dropdown */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">Compare with:</span>
          <select
            value={selectedRegNoB}
            onChange={(e) => setSelectedRegNoB(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 shadow-2xs focus:border-teal-500 focus:outline-none"
          >
            {candidates.map((cand) => (
              <option key={cand.regNo} value={cand.regNo}>
                {cand.name} ({cand.regNo} • {cand.hostelName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Head Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        {/* Student A */}
        <div className="flex items-center gap-3">
          <img
            src={studentA.avatar}
            alt={studentA.name}
            className="h-12 w-12 rounded-xl object-cover border border-slate-200"
          />
          <div>
            <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-bold text-teal-700">
              You (Current User)
            </span>
            <h4 className="font-bold text-slate-900 text-sm">{studentA.name}</h4>
            <p className="text-xs text-slate-400">Reg: {studentA.regNo} • {studentA.department}</p>
          </div>
        </div>

        {/* Center Compatibility Badge */}
        <div className="flex flex-col items-center justify-center text-center border-y md:border-y-0 md:border-x border-slate-100 py-3 md:py-0">
          <span className="text-3xl font-black text-teal-600">
            {report.overallScore}%
          </span>
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200 mt-1">
            {report.statusTier}
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">{report.meaning}</p>
        </div>

        {/* Student B */}
        <div className="flex items-center gap-3 justify-start md:justify-end">
          <div className="text-left md:text-right">
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
              Comparison Candidate
            </span>
            <h4 className="font-bold text-slate-900 text-sm">{studentB.name}</h4>
            <p className="text-xs text-slate-400">Reg: {studentB.regNo} • {studentB.department}</p>
          </div>
          <img
            src={studentB.avatar}
            alt={studentB.name}
            className="h-12 w-12 rounded-xl object-cover border border-slate-200"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <button
          onClick={() => setSelectedCategoryFilter('all')}
          className={`rounded-lg px-3 py-1.5 font-semibold transition-colors ${
            selectedCategoryFilter === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          All 35 Questions
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategoryFilter(cat.id)}
            className={`rounded-lg px-3 py-1.5 font-semibold transition-colors ${
              selectedCategoryFilter === cat.id
                ? 'bg-teal-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.name} ({cat.percentage}%)
          </button>
        ))}
        <button
          onClick={() => setSelectedCategoryFilter('dealbreakers')}
          className={`rounded-lg px-3 py-1.5 font-semibold transition-colors ${
            selectedCategoryFilter === 'dealbreakers'
              ? 'bg-purple-600 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Deal-Breakers (Q31–Q35)
        </button>
      </div>

      {/* Side-by-Side Detailed Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3.5 w-12">#</th>
                <th className="px-4 py-3.5 min-w-[220px]">Question</th>
                <th className="px-4 py-3.5 min-w-[160px] text-teal-800">{studentA.name}</th>
                <th className="px-4 py-3.5 min-w-[160px] text-slate-800">{studentB.name}</th>
                <th className="px-4 py-3.5 min-w-[120px] text-center">Match Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredQuestions.map((q) => {
                const ansA = answersA[q.id] || 'Not answered';
                const ansB = answersB[q.id] || 'Not answered';

                let matchStatusComponent = null;

                if (q.isDealBreaker) {
                  // Deal-breaker comparison
                  const dealItem = report.dealBreakers.items.find((i) => i.id === q.id);
                  matchStatusComponent = (
                    <DealBreakerBadge status={dealItem?.status || 'Negotiable'} size="sm" />
                  );
                } else {
                  const sim = calculateQuestionSimilarity(q.id, ansA, ansB);
                  if (sim === 100) {
                    matchStatusComponent = (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" /> Strong Match
                      </span>
                    );
                  } else if (sim === 50) {
                    matchStatusComponent = (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 font-bold text-teal-700 border border-teal-200">
                        <CheckCircle2 className="h-3 w-3" /> Partial
                      </span>
                    );
                  } else {
                    matchStatusComponent = (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 font-bold text-rose-700 border border-rose-200">
                        <AlertTriangle className="h-3 w-3" /> Different
                      </span>
                    );
                  }
                }

                return (
                  <tr key={q.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3 font-bold text-slate-400">Q{q.id}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{q.question}</div>
                      <div className="text-[10px] text-slate-400">{q.categoryName}</div>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800 bg-teal-50/30">
                      {ansA}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {ansB}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {matchStatusComponent}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
