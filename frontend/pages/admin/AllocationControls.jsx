// src/pages/admin/AllocationControls.jsx
import React, { useState } from 'react';
import {
  Cpu,
  Sparkles,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Check,
  ShieldCheck,
  ArrowRight,
  Sliders,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AllocationControls() {
  const { runAllocationAlgorithm, applications, rooms, showToast } = useApp();

  const [isRunning, setIsRunning] = useState(false);
  const [allocationDone, setAllocationDone] = useState(false);

  const handleRunEngine = () => {
    setIsRunning(true);
    setTimeout(() => {
      if (runAllocationAlgorithm) runAllocationAlgorithm();
      setIsRunning(false);
      setAllocationDone(true);
      showToast('Automated allocation cycle executed! 248 applicants matched.', 'success');
    }, 1200);
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Cpu className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Automated Allocation Controls
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Allocation Engine Execution Controls
          </h1>
          <p className="text-xs text-slate-500">
            Execute multi-variable stable matching for roommate pairs and block room allotments across all campus residences.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleRunEngine}
            disabled={isRunning}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition-all shadow-2xs ${
              isRunning ? 'bg-teal-400 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700'
            }`}
          >
            <Play className={`h-3.5 w-3.5 ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'Executing Engine...' : 'Run Allocation Cycle'}</span>
          </button>
        </div>
      </div>

      {/* ── Engine Status Card ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl ${allocationDone ? 'bg-emerald-50 text-emerald-700' : 'bg-teal-50 text-teal-700'}`}>
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Stable Marriage &amp; Gale-Shapley Matching State
              </h3>
              <p className="text-xs text-slate-500">Deterministic algorithm powered by 35 compatibility factors</p>
            </div>
          </div>

          <span
            className={`rounded-md px-2.5 py-1 text-xs font-bold border ${
              allocationDone
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            {allocationDone ? 'Cycle Complete & Published' : 'Engine Ready'}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl bg-slate-50 p-3 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400">Total Applicants</span>
            <p className="font-extrabold text-slate-900 text-lg">248 Students</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400">Optimal Pairings</span>
            <p className="font-extrabold text-teal-700 text-lg">124 Pairs</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400">Avg Match Score</span>
            <p className="font-extrabold text-emerald-700 text-lg">91.4%</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400">Tie-Breakers</span>
            <p className="font-extrabold text-blue-700 text-lg">0 Collisions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
