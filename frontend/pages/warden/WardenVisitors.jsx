// src/pages/warden/WardenVisitors.jsx
import React, { useState, useMemo } from 'react';
import {
  UserCheck,
  Building,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Plus,
  ShieldCheck,
  Phone,
  LogOut,
  Eye,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenVisitors() {
  const { currentUser } = useAuth();
  const { visitors, checkInVisitor, checkOutVisitor, students, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);

  // New visitor form
  const [newVisitor, setNewVisitor] = useState({
    visitorName: '',
    contactNumber: '',
    relation: 'Father',
    studentName: 'L Jithesh',
    rollNo: '12400002',
    roomNumber: 'B-811',
    purpose: '',
    idProofType: 'Aadhaar Card'
  });

  // Filtered visitors
  const filteredVisitors = useMemo(() => {
    return visitors.filter((v) => {
      const matchesSearch =
        (v.visitorName && v.visitorName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (v.studentName && v.studentName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (v.roomNumber && v.roomNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (v.id && v.id.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'all' ||
        (v.status && v.status.toLowerCase() === statusFilter.toLowerCase());

      return matchesSearch && matchesStatus;
    });
  }, [visitors, searchQuery, statusFilter]);

  // Operational metrics
  const totalVisitors = visitors.length;
  const currentlyInside = visitors.filter((v) => v.status === 'Checked In').length;
  const checkedOutCount = visitors.filter((v) => v.status === 'Checked Out').length;

  const handleCheckInSubmit = (e) => {
    e.preventDefault();
    if (!newVisitor.visitorName || !newVisitor.purpose) {
      showToast('Please enter visitor name and purpose', 'warning');
      return;
    }

    checkInVisitor({
      ...newVisitor,
      hostelName: assignedHostel
    });

    setIsCheckInModalOpen(false);
    setNewVisitor({
      visitorName: '',
      contactNumber: '',
      relation: 'Father',
      studentName: 'L Jithesh',
      rollNo: '12400002',
      roomNumber: 'B-811',
      purpose: '',
      idProofType: 'Aadhaar Card'
    });
  };

  const handleCheckOut = (visitorId, visitorName) => {
    checkOutVisitor(visitorId);
    showToast(`Visitor ${visitorName} marked as checked out. Pass closed.`, 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Visitor &amp; Guest Security Registry
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Visitor Management Logs
          </h1>
          <p className="text-xs text-slate-500">
            Monitor real-time guest entries, verify government ID proofs, and oversee security check-outs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsCheckInModalOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Register Visitor</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Visits Logged</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalVisitors}</p>
          <p className="text-[11px] text-slate-400">Electronic pass history</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Currently Inside Hostel</span>
          <p className="text-2xl font-black text-amber-800 mt-1">{currentlyInside}</p>
          <p className="text-[11px] text-amber-700/80">Active campus guest badges</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Checked Out Safely</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">{checkedOutCount}</p>
          <p className="text-[11px] text-emerald-700/80">Within visiting hours</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Security Clearance</span>
          <p className="text-2xl font-black text-blue-800 mt-1">100%</p>
          <p className="text-[11px] text-blue-700/80">Photo ID verified at gate</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by visitor, resident student, or room..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'Checked In', 'Checked Out'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                statusFilter === status
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {status === 'all' ? 'All Visitors' : status}
            </button>
          ))}
        </div>
      </div>

      {/* ── Visitors Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Visitor Pass</th>
                <th className="py-3 px-4">Visitor Details</th>
                <th className="py-3 px-4">Resident Visited</th>
                <th className="py-3 px-4">Visit Purpose</th>
                <th className="py-3 px-4">Check-in Time</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredVisitors.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">
                    No visitor records match the current criteria.
                  </td>
                </tr>
              ) : (
                filteredVisitors.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      #{v.id}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{v.visitorName}</div>
                      <div className="text-[11px] text-slate-500">
                        {v.relation} • {v.contactNumber}
                      </div>
                      <div className="text-[10px] text-slate-400">{v.idProofType}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{v.studentName}</div>
                      <div className="text-[11px] text-teal-700 font-semibold">
                        Room {v.roomNumber || 'B-811'}
                      </div>
                    </td>

                    <td className="py-3 px-4 max-w-xs text-slate-600">
                      {v.purpose}
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-slate-800 font-medium">{v.checkInTime}</div>
                      {v.checkOutTime && (
                        <div className="text-[10px] text-slate-400">Out: {v.checkOutTime}</div>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      {v.status === 'Checked In' ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 border border-amber-200">
                          <Clock className="h-3 w-3" />
                          Inside Hostel
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 border border-slate-200">
                          <CheckCircle2 className="h-3 w-3 text-slate-500" />
                          Checked Out
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      {v.status === 'Checked In' && (
                        <button
                          onClick={() => handleCheckOut(v.id, v.visitorName)}
                          className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
                        >
                          <LogOut className="h-3 w-3" />
                          <span>Check Out</span>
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

      {/* ── Check In Visitor Modal ── */}
      {isCheckInModalOpen && (
        <Modal
          isOpen={isCheckInModalOpen}
          onClose={() => setIsCheckInModalOpen(false)}
          title="Register New Visitor Entry"
          size="lg"
        >
          <form onSubmit={handleCheckInSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Visitor Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Chandra"
                  value={newVisitor.visitorName}
                  onChange={(e) => setNewVisitor({ ...newVisitor, visitorName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Contact Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 00000"
                  value={newVisitor.contactNumber}
                  onChange={(e) => setNewVisitor({ ...newVisitor, contactNumber: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Relationship</label>
                <select
                  value={newVisitor.relation}
                  onChange={(e) => setNewVisitor({ ...newVisitor, relation: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
                >
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Brother">Brother</option>
                  <option value="Sister">Sister</option>
                  <option value="Guardian">Guardian</option>
                  <option value="Friend / Classmate">Friend / Classmate</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Resident Student</label>
                <input
                  type="text"
                  value={newVisitor.studentName}
                  onChange={(e) => setNewVisitor({ ...newVisitor, studentName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Room Number</label>
                <input
                  type="text"
                  value={newVisitor.roomNumber}
                  onChange={(e) => setNewVisitor({ ...newVisitor, roomNumber: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Purpose of Visit</label>
              <textarea
                rows="2"
                required
                placeholder="e.g. Delivering winter clothing, personal emergency discussion..."
                value={newVisitor.purpose}
                onChange={(e) => setNewVisitor({ ...newVisitor, purpose: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsCheckInModalOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Issue Visitor Pass
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
