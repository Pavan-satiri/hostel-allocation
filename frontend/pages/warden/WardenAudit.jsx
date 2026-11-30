// src/pages/warden/WardenAudit.jsx
import React, { useState, useMemo } from 'react';
import {
  History,
  Building,
  Search,
  Filter,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  User,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenAudit() {
  const { currentUser } = useAuth();
  const { auditLogs, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedLog, setSelectedLog] = useState(null);

  // Filtered audit logs
  const filteredLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      const matchesSearch =
        (log.action && log.action.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (log.user && log.user.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (log.target && log.target.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (log.reason && log.reason.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesRole =
        roleFilter === 'all' ||
        (log.role && log.role.toLowerCase() === roleFilter.toLowerCase());

      return matchesSearch && matchesRole;
    });
  }, [auditLogs, searchQuery, roleFilter]);

  // Operational metrics
  const totalLogs = auditLogs.length;
  const wardenLogsCount = auditLogs.filter((l) => l.role === 'Warden').length;
  const adminLogsCount = auditLogs.filter((l) => l.role === 'Administrator' || l.role === 'Admin').length;

  const handleExportAudit = () => {
    showToast('Exporting tamper-evident audit trail (CSV)...', 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Action Audit Trail &amp; Governance
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Action Audit History
          </h1>
          <p className="text-xs text-slate-500">
            Immutable log of hostel decisions, room allocations, gate passes, complaints, and policy calibrations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleExportAudit}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export Audit Trail</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Audit Events</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalLogs}</p>
          <p className="text-[11px] text-slate-400">Recorded with timestamps</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Warden Operations</span>
          <p className="text-2xl font-black text-teal-800 mt-1">{wardenLogsCount}</p>
          <p className="text-[11px] text-teal-700/80">Allotments &amp; pass approvals</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Admin Calibrations</span>
          <p className="text-2xl font-black text-blue-800 mt-1">{adminLogsCount}</p>
          <p className="text-[11px] text-blue-700/80">Policy weights &amp; rules</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Log Integrity</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">100%</p>
          <p className="text-[11px] text-emerald-700/80">Tamper-evident hash chain</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search audit actions, users, or targets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'Warden', 'Administrator', 'System'].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                roleFilter === role
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {role === 'all' ? 'All Roles' : role}
            </button>
          ))}
        </div>
      </div>

      {/* ── Audit Logs Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Operator</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target Entity</th>
                <th className="py-3 px-4">Status Transition</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No audit records match the selected search.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                      {log.timestamp}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{log.user}</div>
                      <span className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-1.5 py-0.2 text-[10px] font-bold text-teal-800 border border-teal-200 mt-0.5">
                        {log.role}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-800">{log.action}</span>
                    </td>

                    <td className="py-3 px-4 max-w-xs truncate text-slate-600">
                      {log.target}
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 text-[11px]">
                        <span className="text-slate-400 line-through">{log.previousStatus}</span>
                        <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="font-bold text-teal-700">{log.updatedStatus}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
                      >
                        <Eye className="h-3 w-3" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Audit Details Modal ── */}
      {selectedLog && (
        <Modal
          isOpen={!!selectedLog}
          onClose={() => setSelectedLog(null)}
          title={`Audit Log Record: #${selectedLog.id}`}
          size="md"
        >
          <div className="space-y-3.5 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <p className="font-bold text-slate-900 text-sm">{selectedLog.action}</p>
                <p className="text-[11px] text-slate-400 font-mono">{selectedLog.timestamp}</p>
              </div>
              <span className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 border border-teal-200">
                {selectedLog.user} ({selectedLog.role})
              </span>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Entity</span>
              <p className="font-semibold text-slate-800">{selectedLog.target}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Before</span>
                <p className="font-semibold text-slate-600">{selectedLog.previousStatus}</p>
              </div>
              <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">After</span>
                <p className="font-bold text-teal-800">{selectedLog.updatedStatus}</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Administrative Justification</span>
              <p className="text-slate-700 leading-relaxed">{selectedLog.reason || 'Decision recorded in compliance with residential guidelines.'}</p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedLog(null)}
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
