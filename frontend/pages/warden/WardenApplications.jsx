// src/pages/warden/WardenApplications.jsx
import React, { useState, useMemo } from 'react';
import {
  FileText,
  Search,
  Filter,
  Building,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  AlertCircle,
  Check,
  X,
  Send,
  BedDouble,
  Award,
  MapPin,
  Calendar
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenApplications() {
  const { currentUser } = useAuth();
  const { applications, updateApplicationStatus, rooms, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  // Filters & State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeApp, setActiveApp] = useState(null);

  // Modal review form
  const [newStatus, setNewStatus] = useState('Approved');
  const [selectedRoom, setSelectedRoom] = useState('');
  const [remarks, setRemarks] = useState('');

  // Filtered applications
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        (app.studentName && app.studentName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (app.rollNo && app.rollNo.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (app.id && app.id.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'all' ||
        app.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [applications, searchQuery, statusFilter]);

  // Operational metrics
  const totalApps = applications.length;
  const pendingCount = applications.filter((a) => a.status === 'Submitted' || a.status === 'Under Review').length;
  const approvedCount = applications.filter((a) => a.status === 'Approved' || a.status === 'Draft Allocated').length;
  const rejectedCount = applications.filter((a) => a.status === 'Rejected').length;

  const handleOpenReview = (app) => {
    setActiveApp(app);
    setNewStatus(app.status === 'Submitted' || app.status === 'Under Review' ? 'Approved' : app.status);
    setSelectedRoom(app.allocatedRoom || 'B-811');
    setRemarks(app.wardenRemarks || '');
  };

  const handleSaveReview = (e) => {
    e.preventDefault();
    if (!activeApp) return;

    updateApplicationStatus(activeApp.id, newStatus, newStatus === 'Approved' ? selectedRoom : null, remarks);
    showToast(`Application #${activeApp.id} updated to ${newStatus}`, 'success');
    setActiveApp(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
      case 'Allocated':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-3 w-3" />
            {status}
          </span>
        );
      case 'Under Review':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200">
            <Clock className="h-3 w-3" />
            Under Review
          </span>
        );
      case 'Submitted':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 border border-amber-200">
            <Clock className="h-3 w-3" />
            Pending Review
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700 border border-rose-200">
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
      {/* ── Top Header Banner (Light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Resident Application Management
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Hostel Applications
          </h1>
          <p className="text-xs text-slate-500">
            Evaluate room intake submissions, verify priority metrics, and grant room allotments.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <span className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 shadow-2xs">
            Pending Actions: <strong className="text-amber-900 font-bold">{pendingCount}</strong>
          </span>
        </div>
      </div>

      {/* ── Operational Metric Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Applications</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalApps}</p>
          <p className="text-[11px] text-slate-400">Current academic term</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Awaiting Review</span>
          <p className="text-2xl font-black text-amber-800 mt-1">{pendingCount}</p>
          <p className="text-[11px] text-amber-700/80">Requires warden decision</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Approved &amp; Allotted</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">{approvedCount}</p>
          <p className="text-[11px] text-emerald-700/80">Room keys assigned</p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700">Rejected / Ineligible</span>
          <p className="text-2xl font-black text-rose-800 mt-1">{rejectedCount}</p>
          <p className="text-[11px] text-rose-700/80">Disciplinary or quota cut-off</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student, roll no, or app ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'Submitted', 'Under Review', 'Approved', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                statusFilter === status
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {status === 'all' ? 'All Applications' : status}
            </button>
          ))}
        </div>
      </div>

      {/* ── Applications Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">App ID</th>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Preference &amp; Type</th>
                <th className="py-3 px-4">Priority Score</th>
                <th className="py-3 px-4">Submission Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">
                    No applications match the current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      #{app.id}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{app.studentName}</div>
                      <div className="text-[11px] text-slate-400">{app.rollNo} • {app.department || 'CSE'}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">
                        {app.preferredRoomType || 'Double Sharing'}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {app.acPreference || 'AC Required'} • {app.preferredBlock || 'Block B'}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                        <Award className="h-3 w-3 text-teal-600" />
                        {app.priorityScore || 88.5} / 100
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        CGPA {app.cgpa || 8.8} • {app.distanceFromHomeKm || 650} km
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-600">
                      {app.submissionDate || '2026-10-15'}
                    </td>

                    <td className="py-3 px-4">
                      {getStatusBadge(app.status)}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenReview(app)}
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

      {/* ── Review Application Modal ── */}
      {activeApp && (
        <Modal
          isOpen={!!activeApp}
          onClose={() => setActiveApp(null)}
          title={`Review Application: #${activeApp.id}`}
          size="lg"
        >
          <form onSubmit={handleSaveReview} className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Applicant</span>
                <p className="font-bold text-slate-900 text-sm">{activeApp.studentName}</p>
                <p className="text-[11px] text-slate-500">{activeApp.rollNo} • {activeApp.department} ({activeApp.year})</p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Merit &amp; Distance</span>
                <p className="font-bold text-teal-700 text-sm">Priority Score: {activeApp.priorityScore || 88.5} pts</p>
                <p className="text-[11px] text-slate-500">CGPA: {activeApp.cgpa} • Home Distance: {activeApp.distanceFromHomeKm} km</p>
              </div>
            </div>

            {activeApp.specialRemarks && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs">
                <p className="font-bold text-amber-900 flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-700" />
                  Applicant Special Notes
                </p>
                <p className="text-amber-800 text-[11px] mt-1">{activeApp.specialRemarks}</p>
              </div>
            )}

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Warden Decision</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
              >
                <option value="Approved">Approve &amp; Grant Allocation</option>
                <option value="Under Review">Keep Under Review</option>
                <option value="Rejected">Reject Application</option>
              </select>
            </div>

            {newStatus === 'Approved' && (
              <div className="space-y-1 text-xs">
                <label className="font-bold text-slate-700">Assign Hostel Room</label>
                <select
                  value={selectedRoom}
                  onChange={(e) => setSelectedRoom(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
                >
                  <option value="B-811">Room B-811 (Block B, Floor 8 - Double AC)</option>
                  <option value="B-102">Room B-102 (Block B, Floor 1 - Double Non-AC)</option>
                  <option value="B-204">Room B-204 (Block B, Floor 2 - Double AC)</option>
                  <option value="B-205">Room B-205 (Block B, Floor 2 - Triple AC)</option>
                </select>
              </div>
            )}

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Official Warden Remarks</label>
              <textarea
                rows="3"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter remarks recorded in student official file and decision audit..."
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveApp(null)}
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
