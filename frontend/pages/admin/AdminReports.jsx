// src/pages/admin/AdminReports.jsx
import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  Building2,
  Users,
  CheckCircle2,
  PieChart,
  DollarSign,
  Sparkles,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminReports() {
  const { hostels, students, payments, showToast } = useApp();

  const handleExport = (type) => {
    showToast(`Generating ${type} report for university senate review...`, 'info');
  };

  const hostelBreakdowns = [
    { name: 'Hostel BS13', code: 'BS13', gender: 'Boys', totalBeds: 250, occupied: 232, percent: 92.8, revenue: '₹10,44,000' },
    { name: 'Mandakini Hall of Residence', code: 'MAND-01', gender: 'Boys', totalBeds: 300, occupied: 278, percent: 92.6, revenue: '₹12,51,000' },
    { name: 'Nilgiri Hall of Residence', code: 'NIL-02', gender: 'Girls', totalBeds: 350, occupied: 326, percent: 93.1, revenue: '₹14,67,000' }
  ];

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <BarChart3 className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Campus Housing Analytics &amp; Insights
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Campus Analytics &amp; Strategic Insights
          </h1>
          <p className="text-xs text-slate-500">
            Monitor university-wide occupancy trends, gender parity in bed allocation, fee collection rates, and compatibility efficacy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => handleExport('Executive Dossier (PDF)')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Executive Dossier</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Campus Occupancy</span>
          <p className="text-2xl font-black text-slate-900 mt-1">92.8%</p>
          <p className="text-[11px] text-slate-400">836 of 900 active beds</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Fee Collection Parity</span>
          <p className="text-2xl font-black text-teal-800 mt-1">98.4%</p>
          <p className="text-[11px] text-teal-700/80">₹37,62,000 processed</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Roommate Retention</span>
          <p className="text-2xl font-black text-blue-800 mt-1">96.2%</p>
          <p className="text-[11px] text-blue-700/80">Low room shift requests</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">SLA Compliance</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">94.8%</p>
          <p className="text-[11px] text-emerald-700/80">Warden &amp; repair speed</p>
        </div>
      </div>

      {/* ── Hostels Performance Matrix ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Residential Facility Performance &amp; Revenue</h3>
          <p className="text-xs text-slate-500">Live operational indicators across university halls</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-3">Residence Hall</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Total Beds</th>
                <th className="py-2.5 px-3">Occupied</th>
                <th className="py-2.5 px-3">Density %</th>
                <th className="py-2.5 px-3 text-right">Term Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {hostelBreakdowns.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3 font-bold text-slate-900">
                    {item.name}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                      {item.gender}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 font-semibold">{item.totalBeds}</td>
                  <td className="py-2.5 px-3 text-teal-800 font-bold">{item.occupied}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-teal-600 h-2 rounded-full"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-700">{item.percent}%</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-right font-extrabold text-teal-700">{item.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
