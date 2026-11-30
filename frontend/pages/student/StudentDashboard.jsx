// src/pages/student/StudentDashboard.jsx
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Home,
  Users2,
  CalendarDays,
  AlertCircle,
  FileText,
  CreditCard,
  RotateCcw,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Building
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import { detectPersonalityTendency } from '../../utils/compatibilityEngine';

export default function StudentDashboard() {
  const { currentUser } = useAuth();
  const {
    getStudentAnswers,
    getTopRoommateMatches,
    applications,
    leaves,
    complaints,
    payments
  } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const answers = getStudentAnswers(regNo);
  const isTestCompleted = currentUser?.testCompleted || Object.keys(answers).length >= 35;
  const personalityTendency = detectPersonalityTendency(answers);

  const topMatches = getTopRoommateMatches(regNo);
  const bestMatch = topMatches[0] || null;

  // Recent activity
  const studentApp = applications.find((a) => a.rollNo === regNo || a.studentId === currentUser?.id) || applications[0];
  const activeLeave = leaves.find((l) => l.rollNo === regNo) || leaves[0];
  const activeComplaint = complaints.find((c) => c.rollNo === regNo) || complaints[0];
  const pendingPayment = payments.find((p) => p.status === 'Pending') || payments[0];

  return (
    <div className="space-y-6 animate-fade-in py-1">
      {/* 1. Header Banner */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 border border-teal-200">
              <Building className="h-3.5 w-3.5" />
              {currentUser?.hostelName || 'Hostel BS13'} • Room {currentUser?.room || 'B-811'}
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {currentUser?.name || 'L Jithesh'}!
          </h1>

          <p className="text-xs text-slate-500">
            Registration No: <span className="font-semibold text-slate-700">{regNo}</span> • {currentUser?.department || 'Computer Science & Engineering'} • 2nd Year
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => navigate('/student/application')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-full border border-[#99f6e4] bg-[#ccfbf1] px-4 py-2 text-xs font-bold text-[#105d58] hover:bg-[#bbf7eb] hover:border-[#5eead4] transition-all shadow-2xs"
          >
            <FileText className="h-3.5 w-3.5 text-[#105d58]" />
            <span>Hostel Application</span>
          </button>
          <button
            onClick={() => navigate('/student/leave')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <CalendarDays className="h-3.5 w-3.5 text-slate-500" />
            <span>Apply for Leave</span>
          </button>
        </div>
      </div>

      {/* 2. THE 4 COMPACT BOXES (Room, Hostel Application, Hostel Leave, Fee) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Hostel & Room"
          value={currentUser?.room || 'B-811'}
          subtitle={currentUser?.hostelName || 'Hostel BS13'}
          subtitleColor="text-teal-700"
          icon={Home}
          compact={true}
          onClick={() => navigate('/student/my-room')}
        />

        <StatCard
          title="Hostel Application"
          value={studentApp?.status || 'Approved'}
          subtitle="Spring 2027 Verified"
          subtitleColor="text-emerald-600"
          icon={FileText}
          compact={true}
          onClick={() => navigate('/student/application')}
        />

        <StatCard
          title="Hostel Leave"
          value={activeLeave?.status === 'Approved' ? 'Active Pass' : 'Pending'}
          subtitle={activeLeave?.departureDate ? `${activeLeave.departureDate} (Valid)` : 'Nov 25 - Nov 27'}
          subtitleColor="text-amber-600"
          icon={CalendarDays}
          compact={true}
          onClick={() => navigate('/student/leave')}
        />

        <StatCard
          title="Hostel Fees & Dues"
          value="₹48,000"
          subtitle="Spring 2027 Paid"
          subtitleColor="text-emerald-600"
          icon={CreditCard}
          compact={true}
          onClick={() => navigate('/student/payments')}
        />
      </div>

      {/* 3. Middle Section: Top Roommate Matches & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Roommate Matches Widget */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Users2 className="h-4.5 w-4.5 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Top Roommate Compatibility Matches
              </h3>
            </div>
            <Link
              to="/student/find-roommate"
              className="text-xs font-bold text-teal-600 hover:text-teal-700"
            >
              Browse All Top 3 →
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {topMatches.map((m) => (
              <div key={m.student.regNo} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={m.student.avatar}
                    alt={m.student.name}
                    className="h-10 w-10 rounded-xl object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-slate-800">{m.student.name}</h4>
                    <p className="text-[11px] text-slate-400">
                      Reg: {m.student.regNo} • {m.student.department}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-sm font-black text-teal-600 block">{m.score}%</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{m.report.statusTier}</span>
                  </div>
                  <button
                    onClick={() => navigate(`/student/compare-roommates?target=${m.student.regNo}`)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Compare
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Portal Navigation */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Quick Actions
          </h3>

          <div className="space-y-2">
            <button
              onClick={() => navigate('/student/rooms')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-100/80 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <Building className="h-4 w-4 text-teal-600" />
                <span className="text-xs font-bold text-slate-700">Check Room Availability</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>

            <button
              onClick={() => navigate('/student/transfer')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-100/80 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <Users2 className="h-4 w-4 text-teal-600" />
                <span className="text-xs font-bold text-slate-700">Mutual Room Shifting</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>

            <button
              onClick={() => navigate('/student/complaints')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-100/80 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-4 w-4 text-teal-600" />
                <span className="text-xs font-bold text-slate-700">Lodge Maintenance Ticket</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>

            <button
              onClick={() => navigate('/student/compatibility-profile')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-100/80 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-teal-600" />
                <span className="text-xs font-bold text-slate-700">My Lifestyle Profile</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. THE ASSESSMENT CARD SENT TO THE BOTTOM */}
      <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-white to-teal-50/40 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-teal-100/80 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Personality & Roommate Compatibility Assessment
              </h2>
              <p className="text-[11px] text-slate-500">
                Exact 35-question lifestyle matching engine with transparent heuristic scoring
              </p>
            </div>
          </div>

          {isTestCompleted ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" /> Assessment Completed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 border border-amber-200 animate-pulse">
              <Clock className="h-3.5 w-3.5" /> Assessment Pending
            </span>
          )}
        </div>

        {/* Assessment Details Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Status & Scope
            </span>
            <p className="text-sm font-bold text-slate-800">
              {isTestCompleted ? '35/35 Questions Answered' : 'Pending First-Time Test'}
            </p>
            <p className="text-[11px] text-slate-400">
              Last assessed: {currentUser?.lastAssessmentDate || 'Nov 16, 2026'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Detected Personality
            </span>
            <p className="text-sm font-bold text-teal-700">
              {personalityTendency || 'Ambivert coder & quiet learner'}
            </p>
            <p className="text-[11px] text-slate-400">
              Q1–Q5 Disposition baseline
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Top Match Potential
            </span>
            <p className="text-sm font-bold text-emerald-700">
              {bestMatch ? `${bestMatch.score}% (${bestMatch.student.name})` : '96% (Devendra K. Rao)'}
            </p>
            <p className="text-[11px] text-slate-400">
              {bestMatch?.report.statusTier || 'Exceptional Match'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex flex-col justify-center space-y-2">
            <button
              onClick={() => navigate('/student/compatibility-result')}
              className="w-full flex items-center justify-between rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs"
            >
              <span>View Full Report</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => navigate('/student/compatibility-test')}
              className="w-full flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3 w-3" /> Retake Test
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
