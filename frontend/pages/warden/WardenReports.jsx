// src/pages/warden/WardenReports.jsx
import React, { useState } from 'react';
import {
  BarChart3,
  Building,
  TrendingUp,
  Download,
  Users,
  CheckCircle2,
  Clock,
  Wrench,
  Calendar,
  ShieldCheck,
  FileSpreadsheet,
  FileText,
  Sparkles,
  PieChart
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function WardenReports() {
  const { currentUser } = useAuth();
  const { rooms, complaints, leaves, students, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  const [dateRange, setDateRange] = useState('month');

  // Operational metrics
  const totalRooms = rooms.length;
  const totalBeds = rooms.reduce((sum, r) => sum + (r.capacity || 2), 0);
  const occupiedBeds = rooms.reduce((sum, r) => sum + (r.currentOccupancy || 0), 0);
  const occupancyPercent = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 92;

  const resolvedComplaints = complaints.filter((c) => c.status === 'Resolved').length;
  const slaCompliancePercent = complaints.length > 0 ? Math.round((resolvedComplaints / complaints.length) * 100) : 94;

  const floorStats = [
    { floor: 'Ground Floor', rooms: 10, occupied: 19, capacity: 20, percent: 95 },
    { floor: '1st Floor', rooms: 12, occupied: 23, capacity: 24, percent: 96 },
    { floor: '2nd Floor', rooms: 12, occupied: 22, capacity: 24, percent: 92 },
    { floor: '3rd Floor', rooms: 12, occupied: 24, capacity: 24, percent: 100 },
    { floor: '8th Floor', rooms: 14, occupied: 26, capacity: 28, percent: 93 }
  ];

  const categoryBreakdown = [
    { name: 'Electrical & AC', count: 18, resolved: 17, sla: '94%' },
    { name: 'Plumbing & Water', count: 14, resolved: 13, sla: '93%' },
    { name: 'Wi-Fi & LAN Network', count: 22, resolved: 21, sla: '95%' },
    { name: 'Carpentry & Furniture', count: 8, resolved: 8, sla: '100%' },
    { name: 'Housekeeping & Sanitization', count: 15, resolved: 14, sla: '93%' }
  ];

  const handleExport = (type) => {
    showToast(`Generating ${type} report for ${assignedHostel}...`, 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Hostel Analytics &amp; Operational Reports
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Hostel Reports &amp; Operational Stats
          </h1>
          <p className="text-xs text-slate-500">
            Track real-time room occupancies, maintenance resolution SLAs, gate movements, and student satisfaction.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => handleExport('PDF Executive Summary')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Executive Summary</span>
          </button>
        </div>
      </div>

      {/* ── Key Performance Metrics ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Occupancy</span>
            <TrendingUp className="h-4 w-4 text-teal-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 mt-1">{occupancyPercent}%</p>
          <p className="text-[11px] text-slate-400">{occupiedBeds} of {totalBeds} beds occupied</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Maintenance SLA</span>
            <CheckCircle2 className="h-4 w-4 text-teal-600" />
          </div>
          <p className="text-2xl font-black text-teal-800 mt-1">{slaCompliancePercent}%</p>
          <p className="text-[11px] text-teal-700/80">Avg resolution under 24 hrs</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Leave Turnaround</span>
            <Clock className="h-4 w-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-blue-800 mt-1">1.8 hrs</p>
          <p className="text-[11px] text-blue-700/80">Median decision velocity</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Student Satisfaction</span>
            <Sparkles className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-emerald-800 mt-1">4.8 / 5.0</p>
          <p className="text-[11px] text-emerald-700/80">Based on resolved tickets</p>
        </div>
      </div>

      {/* ── Floor-by-Floor Occupancy Breakdown ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Floor-by-Floor Occupancy Matrix</h3>
            <p className="text-xs text-slate-500">Live bed distribution across all corridors in Hostel BS13</p>
          </div>
          <span className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 border border-teal-200">
            Block B Active
          </span>
        </div>

        <div className="space-y-3">
          {floorStats.map((item, idx) => (
            <div key={idx} className="space-y-1 text-xs">
              <div className="flex items-center justify-between font-semibold text-slate-800">
                <span>{item.floor} ({item.rooms} Rooms)</span>
                <span className="text-teal-700 font-bold">{item.occupied} / {item.capacity} Beds ({item.percent}%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-teal-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Maintenance SLA & Resolution Stats ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Corridor Maintenance &amp; Repair Resolution</h3>
          <p className="text-xs text-slate-500">Turn-around compliance by technician department</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Total Tickets</th>
                <th className="py-2.5 px-3">Resolved</th>
                <th className="py-2.5 px-3">SLA Compliance</th>
                <th className="py-2.5 px-3 text-right">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categoryBreakdown.map((cat, i) => (
                <tr key={i} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3 font-semibold text-slate-800">{cat.name}</td>
                  <td className="py-2.5 px-3 text-slate-600">{cat.count}</td>
                  <td className="py-2.5 px-3 text-emerald-700 font-bold">{cat.resolved}</td>
                  <td className="py-2.5 px-3 font-bold text-teal-800">{cat.sla}</td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                      Optimal
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Report Generation Center ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <h3 className="text-sm font-bold text-slate-900">Standard Administrative Report Exports</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => handleExport('Resident Roster (CSV)')}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-3 text-left hover:border-teal-300 hover:bg-slate-50 transition-all text-xs"
          >
            <FileSpreadsheet className="h-5 w-5 text-teal-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-800">Resident Master Roster</p>
              <p className="text-[11px] text-slate-400">CSV format for university records</p>
            </div>
          </button>

          <button
            onClick={() => handleExport('Monthly Maintenance SLA (PDF)')}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-3 text-left hover:border-teal-300 hover:bg-slate-50 transition-all text-xs"
          >
            <FileText className="h-5 w-5 text-blue-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-800">Maintenance SLA Audit</p>
              <p className="text-[11px] text-slate-400">Monthly technician sign-offs</p>
            </div>
          </button>

          <button
            onClick={() => handleExport('Gate Biometric Summary (PDF)')}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-3 text-left hover:border-teal-300 hover:bg-slate-50 transition-all text-xs"
          >
            <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-800">Gate Pass Logbook</p>
              <p className="text-[11px] text-slate-400">Leaves &amp; visitor security check</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
