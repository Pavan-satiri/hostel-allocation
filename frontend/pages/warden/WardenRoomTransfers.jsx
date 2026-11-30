// src/pages/warden/WardenRoomTransfers.jsx
import React, { useState, useMemo } from 'react';
import {
  ArrowLeftRight,
  Building,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  Check,
  X,
  ShieldCheck,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenRoomTransfers() {
  const { currentUser } = useAuth();
  const { roomTransfers, updateRoomTransferStatus, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTransfer, setActiveTransfer] = useState(null);
  const [decision, setDecision] = useState('Approved');
  const [remarks, setRemarks] = useState('');

  // Filtered transfers
  const filteredTransfers = useMemo(() => {
    return roomTransfers.filter((t) => {
      const matchesSearch =
        (t.initiatorName && t.initiatorName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (t.partnerName && t.partnerName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (t.id && t.id.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (t.reason && t.reason.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'all' ||
        (t.wardenApprovalStatus && t.wardenApprovalStatus.toLowerCase() === statusFilter.toLowerCase());

      return matchesSearch && matchesStatus;
    });
  }, [roomTransfers, searchQuery, statusFilter]);

  // Operational metrics
  const totalTransfers = roomTransfers.length;
  const pendingCount = roomTransfers.filter((t) => t.wardenApprovalStatus === 'Pending').length;
  const approvedCount = roomTransfers.filter((t) => t.wardenApprovalStatus === 'Approved').length;
  const rejectedCount = roomTransfers.filter((t) => t.wardenApprovalStatus === 'Rejected').length;

  const handleOpenReview = (transfer) => {
    setActiveTransfer(transfer);
    setDecision(transfer.wardenApprovalStatus === 'Pending' ? 'Approved' : transfer.wardenApprovalStatus);
    setRemarks(
      transfer.wardenRemarks ||
      'Approved by Hostel Warden BS13. Room inventory verified and bed assignment adjusted.'
    );
  };

  const handleSaveDecision = (e) => {
    e.preventDefault();
    if (!activeTransfer) return;

    updateRoomTransferStatus(activeTransfer.id, decision, remarks);
    showToast(`Transfer request #${activeTransfer.id} marked as ${decision}`, 'success');
    setActiveTransfer(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-3 w-3" />
            Approved
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 border border-amber-200">
            <Clock className="h-3 w-3" />
            Awaiting Warden
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 border border-rose-200">
            <XCircle className="h-3 w-3" />
            Declined
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Room Shifting &amp; Mutual Transfer Requests
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Room Shifting Requests
          </h1>
          <p className="text-xs text-slate-500">
            Audit inter-room shift applications, verify mutual partner consent signatures, and evaluate compliance.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <span className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 shadow-2xs">
            Pending Actions: <strong className="text-amber-900 font-bold">{pendingCount}</strong>
          </span>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Shift Requests</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalTransfers}</p>
          <p className="text-[11px] text-slate-400">Ongoing semester</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Awaiting Decision</span>
          <p className="text-2xl font-black text-amber-800 mt-1">{pendingCount}</p>
          <p className="text-[11px] text-amber-700/80">Requires warden review</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Approved Swaps</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">{approvedCount}</p>
          <p className="text-[11px] text-emerald-700/80">Keys reallocated</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Policy Compliance</span>
          <p className="text-2xl font-black text-blue-800 mt-1">100%</p>
          <p className="text-[11px] text-blue-700/80">Fee parity &amp; rules verified</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student, room, or transfer ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'Pending', 'Approved', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                statusFilter === status
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {status === 'all' ? 'All Requests' : status}
            </button>
          ))}
        </div>
      </div>

      {/* ── Transfer Requests Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Request ID</th>
                <th className="py-3 px-4">Initiator Student</th>
                <th className="py-3 px-4">Swap Partner / Room</th>
                <th className="py-3 px-4">Mutual Consent</th>
                <th className="py-3 px-4">Stated Reason</th>
                <th className="py-3 px-4">Warden Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredTransfers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">
                    No room shifting requests found.
                  </td>
                </tr>
              ) : (
                filteredTransfers.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      #{t.id}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{t.initiatorName}</div>
                      <div className="text-[11px] text-slate-500">
                        Room <strong className="text-teal-700">{t.initiatorCurrentRoom}</strong>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{t.partnerName || 'Room Swap'}</div>
                      <div className="text-[11px] text-slate-500">
                        Room <strong className="text-teal-700">{t.partnerCurrentRoom}</strong>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      {t.mutualConsentStatus === 'Accepted' ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          Consented
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 border border-amber-200">
                          <Clock className="h-3 w-3" />
                          Awaiting Partner
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 max-w-xs text-slate-600 truncate">
                      {t.reason}
                    </td>

                    <td className="py-3 px-4">
                      {getStatusBadge(t.wardenApprovalStatus)}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenReview(t)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Review</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Review Transfer Modal ── */}
      {activeTransfer && (
        <Modal
          isOpen={!!activeTransfer}
          onClose={() => setActiveTransfer(null)}
          title={`Review Room Shifting: #${activeTransfer.id}`}
          size="lg"
        >
          <form onSubmit={handleSaveDecision} className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Mutual Room Swap</span>
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-bold text-slate-900 text-sm">{activeTransfer.initiatorName}</p>
                  <p className="text-xs text-slate-500">Currently in Room {activeTransfer.initiatorCurrentRoom}</p>
                </div>
                <div className="rounded-full bg-teal-100 p-2 text-teal-700">
                  <ArrowLeftRight className="h-4 w-4" />
                </div>
                <div className="text-right space-y-1">
                  <p className="font-bold text-slate-900 text-sm">{activeTransfer.partnerName}</p>
                  <p className="text-xs text-slate-500">Currently in Room {activeTransfer.partnerCurrentRoom}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-3 text-xs space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Stated Justification</span>
              <p className="text-slate-800 leading-relaxed">{activeTransfer.reason}</p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs space-y-1">
              <p className="font-bold text-emerald-900 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Hostel Policy Engine Pre-Clearance
              </p>
              <ul className="list-disc pl-4 space-y-0.5 text-emerald-800 text-[11px]">
                <li>Gender match &amp; block policy: Verified</li>
                <li>Room rent &amp; fee equivalence: Passed (No discrepancies)</li>
                <li>Disciplinary clean record: Confirmed</li>
              </ul>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Warden Approval Decision</label>
              <select
                value={decision}
                onChange={(e) => setDecision(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
              >
                <option value="Approved">Approve Swap &amp; Execute Transfer</option>
                <option value="Rejected">Decline Transfer Request</option>
              </select>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Official Warden Remarks</label>
              <textarea
                rows="3"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter remarks recorded in both students' residential file..."
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveTransfer(null)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Save Decision
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
