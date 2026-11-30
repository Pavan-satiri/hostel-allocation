// src/pages/admin/AdminDashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  Grid3X3,
  Sliders,
  Cpu,
  BarChart3,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  PieChart,
  Lock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/StatCard';
import { CATEGORIES } from '../../data/compatibilityQuestions';

export default function AdminDashboard() {
  const { currentUser } = useAuth();
  const { hostels, rooms, students, policies, runAllocationAlgorithm } = useApp();
  const navigate = useNavigate();

  const totalRooms = rooms.length;
  const totalStudents = students.length;
  const completedTestCount = students.filter((s) => s.testCompleted).length;
  const pendingTestCount = totalStudents - completedTestCount;

  return (
    <div className="space-y-8 animate-fade-in py-2">
      {/* ── Top Header Banner (Matches Student & Warden Light UI) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building2 className="h-3 w-3 text-[#105d58]" />
            Chief Administrator • Policy Engine Active ({policies.version})
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Hostel Management &amp; Policy Console
          </h1>
          <p className="text-xs text-slate-500">
            Prof. K. Venkatesh • Office of the Dean of Student Affairs • University Housing
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => {
              if (runAllocationAlgorithm) runAllocationAlgorithm();
              navigate('/admin/allocation');
            }}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>Run Allocation Cycle</span>
          </button>
          <button
            onClick={() => navigate('/admin/policies')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Sliders className="h-3.5 w-3.5 text-slate-500" />
            <span>Configure Policies</span>
          </button>
        </div>
      </div>

      {/* COMPATIBILITY ENGINE METRICS FOR ADMIN */}
      <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-white to-purple-50/30 p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-purple-100 pb-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <h2 className="text-sm font-bold text-slate-900">
              University-Wide 35-Question Compatibility Engine Statistics
            </h2>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
            <Lock className="h-3 w-3 text-purple-600" />
            <span>Open-text Q35 answers strictly masked for privacy</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Completed Assessments
            </span>
            <p className="text-2xl font-black text-emerald-600">
              {completedTestCount} <span className="text-xs text-slate-400 font-normal">/ {totalStudents}</span>
            </p>
            <p className="text-[11px] text-slate-400">87.5% campus compliance</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Pending First-Time Tests
            </span>
            <p className="text-2xl font-black text-amber-600">{pendingTestCount}</p>
            <p className="text-[11px] text-slate-400">Auto-prompted on next login</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Mean Compatibility Index
            </span>
            <p className="text-2xl font-black text-teal-600">85.4%</p>
            <p className="text-[11px] text-slate-400">Across eligible roommate pairs</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Optimal Match Potential
            </span>
            <p className="text-2xl font-black text-purple-600">100%</p>
            <p className="text-[11px] text-slate-400">All residents have &gt;75% match</p>
          </div>
        </div>

        {/* Personality Tendency Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Introverted Tendencies</span>
              <span className="text-teal-700">37.5% (3/8)</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full" style={{ width: '37.5%' }} />
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Ambiverted Tendencies</span>
              <span className="text-blue-700">50.0% (4/8)</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '50%' }} />
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Extroverted Tendencies</span>
              <span className="text-purple-700">12.5% (1/8)</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: '12.5%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Campus Hostels"
          value={hostels.length}
          subtitle="Mandakini, Nilgiri, Himalaya"
          icon={Building2}
          colorScheme="teal"
          onClick={() => navigate('/admin/hostels')}
        />

        <StatCard
          title="Total Room Inventory"
          value={totalRooms}
          subtitle="Single, Double & Triple"
          icon={Grid3X3}
          colorScheme="navy"
          onClick={() => navigate('/admin/rooms')}
        />

        <StatCard
          title="Student Registry"
          value={totalStudents}
          subtitle="All 8 demo records active"
          icon={Users}
          colorScheme="amber"
          onClick={() => navigate('/admin/students')}
        />

        <StatCard
          title="Policy Calibration"
          value={policies.version}
          subtitle="Weights: CGPA 35%, Dist 40%"
          icon={Sliders}
          colorScheme="purple"
          onClick={() => navigate('/admin/policies')}
        />
      </div>

      {/* Active Category Weightage Breakdown Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-purple-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Configured Compatibility Category Weightages (Q1–Q30 = 100%)
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-400">
            Deterministic Evaluation Standard
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 block">{cat.questionRange}</span>
              <p className="font-bold text-slate-800 leading-tight">{cat.name}</p>
              <p className="text-sm font-black text-purple-700">{cat.percentage}% Weight</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
