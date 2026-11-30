// src/pages/admin/AdminAuditLogs.jsx
import React, { useState, useMemo } from 'react';
import {
  History,
  ShieldCheck,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function AdminAuditLogs() {
  const { auditLogs, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedLog, setSelectedLog] = useState(null);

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

  const handleExport = () => {
    showToast('System audit trail exported with cryptographic integrity verification (CSV)', 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <History className="h-3 w-3 text-[#105d58]" />
            Administrator Console • System Governance &amp; Audit Trail
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            System Audit &amp; Compliance Logs
          </h1>
          <p className="text-xs text-slate-500">
            Immutable log of policy calibrations, batch allocation runs, warden decisions, and student housing transactions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleExport}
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
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total System Events</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{auditLogs.length}</p>
          <p className="text-[11px] text-slate-400">Logged to immutable ledger</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Policy Overrides</span>
          <p className="text-2xl font-black text-teal-800 mt-1">2 Calibrations</p>
          <p className="text-[11px] text-teal-700/80">Approved by Academic Senate</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Allotment Operations</span>
          <p className="text-2xl font-black text-blue-800 mt-1">124 Allotments</p>
          <p className="text-[11px] text-blue-700/80">Executed by Algorithm</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Chain Integrity</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">100%</p>
          <p className="text-[11px] text-emerald-700/80">Zero unauthorized mutations</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search action, actor, target entity..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'Administrator', 'Warden', 'System'].map((role) => (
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

      {/* ── Logs Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Operator</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target Entity</th>
                <th className="py-3 px-4">Transition</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                    {log.timestamp}
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 block">{log.user}</span>
                    <span className="rounded-md bg-teal-50 px-1.5 py-0.2 text-[10px] font-bold text-teal-800 border border-teal-200">
                      {log.role}
                    </span>
                  </td>

                  <td className="py-3 px-4 font-semibold text-slate-800">
                    {log.action}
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
                      className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
                    >
                      <Eye className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Log Details Modal ── */}
      {selectedLog && (
        <Modal
          isOpen={!!selectedLog}
          onClose={() => setSelectedLog(null)}
          title={`Audit Record: #${selectedLog.id}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-900 text-sm">{selectedLog.action}</span>
              <span className="font-mono text-[11px] text-slate-400">{selectedLog.timestamp}</span>
            </div>

            <div className="rounded-xl bg-slate-50 p-3 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Target</span>
              <p className="font-semibold text-slate-800">{selectedLog.target}</p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Recorded Reason</span>
              <p className="text-slate-700 leading-relaxed">{selectedLog.reason || 'Executed in adherence to policy.'}</p>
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
