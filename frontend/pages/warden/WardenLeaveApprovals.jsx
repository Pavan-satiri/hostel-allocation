// src/pages/warden/WardenLeaveApprovals.jsx
import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Building,
  Phone,
  Eye,
  Check,
  X,
  FileCheck,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenLeaveApprovals() {
  const { currentUser } = useAuth();
  const { leaves, updateLeaveStatus, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeLeave, setActiveLeave] = useState(null);
  const [reviewAction, setReviewAction] = useState('Approved'); // 'Approved' | 'Rejected'
  const [remarks, setRemarks] = useState('');

  // Filtered leaves
  const filteredLeaves = useMemo(() => {
    return leaves.filter((l) => {
      const matchesSearch =
        (l.studentName && l.studentName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (l.rollNo && l.rollNo.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (l.id && l.id.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (l.reason && l.reason.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'all' ||
        (l.status && l.status.toLowerCase() === statusFilter.toLowerCase());

      return matchesSearch && matchesStatus;
    });
  }, [leaves, searchQuery, statusFilter]);

  // Operational metrics
  const totalLeaves = leaves.length;
  const pendingLeaves = leaves.filter((l) => l.status === 'Pending').length;
  const approvedLeaves = leaves.filter((l) => l.status === 'Approved').length;
  const completedLeaves = leaves.filter((l) => l.status === 'Completed').length;

  const handleOpenReview = (leaveItem, defaultAction = 'Approved') => {
    setActiveLeave(leaveItem);
    setReviewAction(defaultAction);
    setRemarks(
      defaultAction === 'Approved'
        ? 'Approved. Resident must report to gate biometric scanner before 8:00 PM on return.'
        : 'Request declined due to ongoing end-term examination guidelines.'
    );
  };

  const handleSaveReview = (e) => {
    e.preventDefault();
    if (!activeLeave) return;

    updateLeaveStatus(activeLeave.id, reviewAction, remarks);
    showToast(`Leave pass #${activeLeave.id} marked as ${reviewAction}`, 'success');
    setActiveLeave(null);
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
            Pending Action
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200">
            <Check className="h-3 w-3" />
            Checked In
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 border border-rose-200">
            <XCircle className="h-3 w-3" />
            Rejected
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
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Resident Leave Pass Administration
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Leave Approvals &amp; Gate Passes
          </h1>
          <p className="text-xs text-slate-500">
            Review outstation departure requests, verify parent consent confirmations, and grant electronic gate permits.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <span className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 shadow-2xs">
            Pending Passes: <strong className="text-amber-900 font-bold">{pendingLeaves}</strong>
          </span>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Submissions</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalLeaves}</p>
          <p className="text-[11px] text-slate-400">Current calendar month</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Awaiting Decision</span>
          <p className="text-2xl font-black text-amber-800 mt-1">{pendingLeaves}</p>
          <p className="text-[11px] text-amber-700/80">Pending warden sign-off</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Currently Outstation</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">{approvedLeaves}</p>
          <p className="text-[11px] text-emerald-700/80">Active campus gate pass</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Returned &amp; Checked In</span>
          <p className="text-2xl font-black text-blue-800 mt-1">{completedLeaves}</p>
          <p className="text-[11px] text-blue-700/80">Biometric check cleared</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student, roll no, or reason..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'Pending', 'Approved', 'Completed', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                statusFilter === status
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {status === 'all' ? 'All Leaves' : status}
            </button>
          ))}
        </div>
      </div>

      {/* ── Leave Passes Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Pass ID</th>
                <th className="py-3 px-4">Student &amp; Room</th>
                <th className="py-3 px-4">Type &amp; Destination</th>
                <th className="py-3 px-4">Departure &amp; Return</th>
                <th className="py-3 px-4">Guardian Contact</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLeaves.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">
                    No leave requests found matching the current search.
                  </td>
                </tr>
              ) : (
                filteredLeaves.map((leave) => (
                  <tr key={leave.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      #{leave.id}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{leave.studentName}</div>
                      <div className="text-[11px] text-slate-400">
                        {leave.rollNo} • Room {leave.roomNumber || 'B-811'}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{leave.leaveType}</div>
                      <div className="text-[11px] text-slate-500">{leave.destination || 'Home Town'}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">
                        Out: {leave.departureDate} ({leave.departureTime})
                      </div>
                      <div className="text-[11px] text-slate-500">
                        In: {leave.returnDate} ({leave.returnTime})
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-slate-700 font-medium">{leave.emergencyContact || '+91 98112 99887'}</div>
                      <div className="text-[10px] text-emerald-600 font-semibold">Consent Verified</div>
                    </td>

                    <td className="py-3 px-4">
                      {getStatusBadge(leave.status)}
                    </td>

                    <td className="py-3 px-4 text-right">
                      {leave.status === 'Pending' ? (
                        <div className="inline-flex items-center gap-1.5 justify-end">
                          <button
                            onClick={() => handleOpenReview(leave, 'Approved')}
                            className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleOpenReview(leave, 'Rejected')}
                            className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all"
                          >
                            Decline
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleOpenReview(leave, leave.status)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
                        >
                          <Eye className="h-3 w-3" />
                          <span>Details</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Review Leave Modal ── */}
      {activeLeave && (
        <Modal
          isOpen={!!activeLeave}
          onClose={() => setActiveLeave(null)}
          title={`Review Leave Pass: #${activeLeave.id}`}
          size="lg"
        >
          <form onSubmit={handleSaveReview} className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Student</span>
                <p className="font-bold text-slate-900 text-sm">{activeLeave.studentName}</p>
                <p className="text-[11px] text-slate-500">{activeLeave.rollNo} • Room {activeLeave.roomNumber || 'B-811'}</p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Departure &amp; Return</span>
                <p className="font-bold text-teal-700 text-xs">
                  {activeLeave.departureDate} &rarr; {activeLeave.returnDate}
                </p>
                <p className="text-[11px] text-slate-500">Destination: {activeLeave.destination}</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-xs space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Stated Purpose</span>
              <p className="text-slate-800 font-medium">{activeLeave.reason || 'Family visit with parent confirmation.'}</p>
              <p className="text-[11px] text-slate-500">Emergency Contact: {activeLeave.emergencyContact}</p>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Warden Approval Decision</label>
              <select
                value={reviewAction}
                onChange={(e) => setReviewAction(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
              >
                <option value="Approved">Approve &amp; Issue Gate Pass</option>
                <option value="Rejected">Decline Leave Request</option>
                <option value="Completed">Mark as Returned &amp; Completed</option>
              </select>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Warden Pass Endorsement &amp; Instructions</label>
              <textarea
                rows="3"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter pass conditions, reporting deadlines, and security checkpoints..."
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveLeave(null)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Confirm Gate Pass
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
