// src/pages/admin/PolicyEngine.jsx
import React, { useState } from 'react';
import {
  Sliders,
  ShieldCheck,
  CheckCircle2,
  Save,
  RotateCcw,
  Sparkles,
  Lock,
  Percent,
  Award,
  MapPin,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function PolicyEngine() {
  const { policies, showToast } = useApp();

  const [weights, setWeights] = useState({
    cgpaWeight: policies?.weights?.cgpaWeight || 35,
    distanceWeight: policies?.weights?.distanceWeight || 40,
    seniorityWeight: policies?.weights?.seniorityWeight || 15,
    roommateMatchWeight: policies?.weights?.roommateMatchWeight || 10
  });

  const totalWeight = weights.cgpaWeight + weights.distanceWeight + weights.seniorityWeight + weights.roommateMatchWeight;

  const handleSave = (e) => {
    e.preventDefault();
    if (totalWeight !== 100) {
      showToast(`Total weights must equal 100% (currently ${totalWeight}%)`, 'warning');
      return;
    }
    showToast('Policy parameters updated and logged to audit trail!', 'success');
  };

  const handleReset = () => {
    setWeights({
      cgpaWeight: 35,
      distanceWeight: 40,
      seniorityWeight: 15,
      roommateMatchWeight: 10
    });
    showToast('Reset to default academic guidelines', 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Sliders className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Policy Engine Calibration
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Policy Configuration Engine
          </h1>
          <p className="text-xs text-slate-500">
            Calibrate merit weights, distance coefficients, quotas, and special accessibility constraints for algorithmic housing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleReset}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            <span>Reset Defaults</span>
          </button>
          <button
            onClick={handleSave}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save &amp; Activate Policy</span>
          </button>
        </div>
      </div>

      {/* ── Weight Calibration Summary ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Allocation Scoring Model Weights</h3>
            <p className="text-xs text-slate-500">Weights are applied to each applicant to compute priority index.</p>
          </div>
          <span
            className={`rounded-md px-2.5 py-1 text-xs font-bold border ${
              totalWeight === 100
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            Total: {totalWeight}% / 100%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {/* CGPA Weight */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 space-y-2">
            <div className="flex justify-between items-center font-bold text-slate-800">
              <span className="flex items-center gap-1.5">
                <Award className="h-4 w-4 text-teal-600" />
                Cumulative CGPA Weight
              </span>
              <span className="text-teal-700 font-extrabold">{weights.cgpaWeight}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights.cgpaWeight}
              onChange={(e) => setWeights({ ...weights, cgpaWeight: Number(e.target.value) })}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">Prioritizes high academic merit across all degree programs.</p>
          </div>

          {/* Distance Weight */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 space-y-2">
            <div className="flex justify-between items-center font-bold text-slate-800">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-teal-600" />
                Home Distance Weight
              </span>
              <span className="text-teal-700 font-extrabold">{weights.distanceWeight}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights.distanceWeight}
              onChange={(e) => setWeights({ ...weights, distanceWeight: Number(e.target.value) })}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">Allocates points based on road distance (km) from home state.</p>
          </div>

          {/* Seniority Weight */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 space-y-2">
            <div className="flex justify-between items-center font-bold text-slate-800">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-teal-600" />
                Academic Year Seniority
              </span>
              <span className="text-teal-700 font-extrabold">{weights.seniorityWeight}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights.seniorityWeight}
              onChange={(e) => setWeights({ ...weights, seniorityWeight: Number(e.target.value) })}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">Favors final-year &amp; graduating batch students.</p>
          </div>

          {/* Roommate Synergy Weight */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 space-y-2">
            <div className="flex justify-between items-center font-bold text-slate-800">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-teal-600" />
                AI Compatibility Match
              </span>
              <span className="text-teal-700 font-extrabold">{weights.roommateMatchWeight}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights.roommateMatchWeight}
              onChange={(e) => setWeights({ ...weights, roommateMatchWeight: Number(e.target.value) })}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">Synergy bonus for students with mutual habit harmony.</p>
          </div>
        </div>
      </div>

      {/* ── Quotas & Mandatory Safeguards ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3 text-xs">
        <h3 className="text-sm font-bold text-slate-900">Accessibility &amp; Special Category Constraints</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 space-y-1">
            <span className="font-bold text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              PWD Mandatory Ground Floor
            </span>
            <p className="text-emerald-800 text-[11px]">Enforces automated allocation of Ground Floor rooms for applicants with mobility support needs.</p>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3 space-y-1">
            <span className="font-bold text-blue-900 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              Merit Scholar Quota (15%)
            </span>
            <p className="text-blue-800 text-[11px]">Reserved allocation quota for university rank-holders and scholarship recipients.</p>
          </div>

          <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-3 space-y-1">
            <span className="font-bold text-purple-900 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-purple-600" />
              International Student Quota (10%)
            </span>
            <p className="text-purple-800 text-[11px]">Guaranteed room allocation for international exchange and foreign national students.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
