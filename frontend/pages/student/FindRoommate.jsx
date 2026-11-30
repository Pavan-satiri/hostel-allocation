// src/pages/student/FindRoommate.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users2,
  Sparkles,
  ArrowRight,
  UserPlus,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  Columns
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import CompatibilityScore from '../../components/CompatibilityScore';

export default function FindRoommate() {
  const { currentUser } = useAuth();
  const { getTopRoommateMatches, sendRoommateRequest, showToast } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const topMatches = getTopRoommateMatches(regNo);

  const [requestedMap, setRequestedMap] = useState({});

  const handleSendRequest = (candidateRegNo, candidateName) => {
    sendRoommateRequest(candidateRegNo);
    setRequestedMap((prev) => ({ ...prev, [candidateRegNo]: true }));
    showToast(`Roommate invitation sent to ${candidateName}!`, 'success');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in py-2">
      {/* Refined Medium Header Banner */}
      <div className="relative overflow-hidden rounded-xl border border-teal-200/90 bg-gradient-to-r from-teal-50/70 via-white to-emerald-50/70 p-4 sm:p-5 shadow-2xs">
        {/* Ambient subtle glow */}
        <div className="absolute -top-8 -right-8 h-28 w-28 rounded-full bg-teal-400/10 blur-xl pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-emerald-400/10 blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 border border-teal-200/80">
              <Sparkles className="h-3 w-3 text-teal-600" />
              <span>AI Lifestyle Matches</span>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                Top Compatible Roommates
              </h1>
              <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                Ranked recommendations powered by your 35-question compatibility test, sleep schedules, and hostel rules.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => navigate('/student/compare-roommates')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-teal-200/90 px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50/80 transition-all shadow-2xs hover:shadow-xs active:scale-98"
            >
              <Columns className="h-3.5 w-3.5 text-teal-600" />
              <span>Compare Side-by-Side</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top 3 Cards Stack */}
      <div className="space-y-6">
        {topMatches.map((match, rank) => {
          const student = match.student;
          const report = match.report;
          const isRequested = requestedMap[student.regNo] || match.requestStatus === 'Request Sent' || match.requestStatus === 'Mutual Match Confirmed';

          return (
            <div
              key={student.regNo}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:shadow-md space-y-6"
            >
              {/* Rank Tag */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-black text-white">
                    #{rank + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-100">
                    {report.statusTier}
                  </span>
                  <span className="text-xs text-slate-400">
                    • {student.personalityType}
                  </span>
                </div>

                <span className="text-xs text-slate-500 font-medium">
                  {student.hostelName} ({student.block})
                </span>
              </div>

              {/* Student Info & Score Row */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                {/* Profile Avatar & Metadata */}
                <div className="flex items-center gap-4">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="h-16 w-16 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{student.name}</h3>
                    <p className="text-xs font-semibold text-slate-500">
                      Reg No: <span className="text-slate-800">{student.regNo}</span> • {student.department}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {student.year} • CGPA: <strong className="text-slate-700">{student.cgpa}</strong> • Home: {student.homeTown} ({student.distanceKm} km)
                    </p>
                  </div>
                </div>

                {/* Score Dial */}
                <div className="flex items-center gap-4 bg-slate-50/70 p-3 rounded-2xl border border-slate-100 self-stretch md:self-auto justify-center">
                  <CompatibilityScore score={report.overallScore} size="sm" showDetails={false} />
                  <div className="text-left text-xs">
                    <span className="font-bold text-slate-900 block">{report.statusTier}</span>
                    <span className="text-slate-500 text-[11px]">{report.meaning}</span>
                  </div>
                </div>
              </div>

              {/* Shared Strengths & Differences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl bg-emerald-50/40 p-3.5 border border-emerald-100 space-y-1.5">
                  <div className="font-bold text-emerald-900 flex items-center gap-1.5 text-[11px]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Key Shared Strengths</span>
                  </div>
                  <ul className="space-y-1 text-slate-600 text-[11px]">
                    {report.sharedStrengths.slice(0, 2).map((s, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-amber-50/40 p-3.5 border border-amber-100 space-y-1.5">
                  <div className="font-bold text-amber-900 flex items-center gap-1.5 text-[11px]">
                    <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                    <span>Noticeable Habit Differences</span>
                  </div>
                  <ul className="space-y-1 text-slate-600 text-[11px]">
                    {report.potentialDifferences.slice(0, 2).map((d, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  onClick={() => navigate(`/student/compare-roommates?target=${student.regNo}`)}
                  className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
                >
                  <span>Compare full answers side-by-side</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/student/compatibility-result')}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    View Full Report
                  </button>

                  <button
                    disabled={isRequested}
                    onClick={() => handleSendRequest(student.regNo, student.name)}
                    className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-xs transition-colors ${isRequested
                      ? 'bg-slate-100 text-slate-500 cursor-not-allowed border border-slate-200'
                      : 'bg-teal-600 text-white hover:bg-teal-700'
                      }`}
                  >
                    {isRequested ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                        <span>Request Sent</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-3.5 w-3.5" />
                        <span>Send Roommate Request</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
