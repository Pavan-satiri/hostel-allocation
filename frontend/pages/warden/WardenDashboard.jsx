// src/pages/warden/WardenDashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Grid3X3,
  Bed,
  Building,
  FileText,
  CalendarDays,
  AlertCircle,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Clock,
  Split,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';

export default function WardenDashboard() {
  const { currentUser } = useAuth();
  const { students, applications, leaves, roomTransfers, complaints } = useApp();
  const navigate = useNavigate();

  // Test stats
  const totalStudents = students.length;
  const completedTestCount = students.filter((s) => s.testCompleted).length;
  const pendingTestCount = totalStudents - completedTestCount;

  const pendingLeaves = leaves.filter((l) => l.status === 'Pending');
  const pendingTransfers = roomTransfers.filter((t) => t.wardenApprovalStatus === 'Pending');
  const activeComplaints = complaints.filter((c) => c.status !== 'Resolved');

  return (
    <div className="space-y-8 animate-fade-in py-2">
      {/* ── Top Header Banner (Matches Student Profile UI) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            Warden Console • {currentUser?.assignedHostelName || 'Hostel BS13'} • Directorate of Residential Services
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Welcome, {currentUser?.name || 'Dr. Rajesh Kumar'}
          </h1>
          <p className="text-xs text-slate-500">
            Hostel operations, student welfare, room allocations, and rapid facility escalation desk.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => navigate('/warden/leave-approvals')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            <span>Review Leaves ({pendingLeaves.length})</span>
          </button>
          <button
            onClick={() => navigate('/warden/allocations')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Split className="h-3.5 w-3.5 text-teal-600" />
            <span>Allocation Review</span>
          </button>
        </div>
      </div>

      {/* COMPATIBILITY TEST OVERVIEW FOR WARDEN */}
      <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-white to-blue-50/40 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-blue-100 pb-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Resident 35-Question Compatibility Overview
            </h2>
          </div>
          <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            Hostel BS13 Cohort
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Completed Assessments
            </span>
            <p className="text-2xl font-black text-emerald-600">{completedTestCount}</p>
            <p className="text-[11px] text-slate-400">Out of {totalStudents} residents</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Pending First-Time Tests
            </span>
            <p className="text-2xl font-black text-amber-600">{pendingTestCount}</p>
            <p className="text-[11px] text-slate-400">Prompted on student sign-in</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Cohort Compatibility Mean
            </span>
            <p className="text-2xl font-black text-teal-600">84.2%</p>
            <p className="text-[11px] text-slate-400">Across verified room pairings</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Active Deal-Breaker Warnings
            </span>
            <p className="text-2xl font-black text-purple-600">2 Pairs</p>
            <p className="text-[11px] text-slate-400">Guest curfew / quiet hour items</p>
          </div>
        </div>
      </div>

      {/* Main Operational Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Residents"
          value="218 Beds"
          subtitle="Hostel BS13 Capacity: 260"
          icon={Users}
          colorScheme="teal"
          badgeText="84% Occupancy"
        />

        <StatCard
          title="Pending Applications"
          value={applications.filter((a) => a.status === 'Submitted').length}
          subtitle="Verification required"
          icon={FileText}
          colorScheme="navy"
          onClick={() => navigate('/warden/applications')}
        />

        <StatCard
          title="Pending Leaves"
          value={pendingLeaves.length}
          subtitle="Awaiting authorization"
          icon={CalendarDays}
          colorScheme="amber"
          onClick={() => navigate('/warden/leave-approvals')}
        />

        <StatCard
          title="Unresolved Repairs"
          value={activeComplaints.length}
          subtitle="Assigned to staff"
          icon={AlertCircle}
          colorScheme="rose"
          onClick={() => navigate('/warden/complaints')}
        />
      </div>

      {/* Compatibility-Based Allocation Recommendations */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Split className="h-5 w-5 text-teal-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Compatibility-Based Draft Allocation Recommendations
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-400">
            Heuristic Policy Verified
          </span>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          <div className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-800">
                <span>L Jithesh (12400002)</span>
                <span className="text-slate-400">↔</span>
                <span>Karan Malhotra (12400006)</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                  96% Match
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Target: <strong>Room B-811 (Double AC)</strong> • Both Ambivert late-night coders with synchronized study habits.
              </p>
            </div>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg">
              Optimal Pairing
            </span>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-800">
                <span>Aanya Sharma (12400001)</span>
                <span className="text-slate-400">↔</span>
                <span>Priya Mehta (12400003)</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                  92% Match
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Target: <strong>Room X-204 (Nilgiri Hall)</strong> • Both Introverts with high cleanliness standards and quiet study focus.
              </p>
            </div>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg">
              Optimal Pairing
            </span>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-bold text-slate-800">
                <span>Arjun Kapoor (12400004)</span>
                <span className="text-slate-400">↔</span>
                <span>Aditya Rao (12400008)</span>
                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700 border border-teal-200">
                  84% Match
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Target: <strong>Room B-102</strong> • Shared sports and friendly social environment preferences.
              </p>
            </div>
            <span className="text-teal-700 font-bold bg-teal-50 px-2.5 py-1 rounded-lg">
              Good Compatibility
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
