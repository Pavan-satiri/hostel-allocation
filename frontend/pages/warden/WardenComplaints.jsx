// src/pages/warden/WardenComplaints.jsx
import React, { useState } from 'react';
import {
  AlertCircle,
  Wrench,
  CheckCircle2,
  Clock,
  User,
  Phone,
  Search,
  Filter,
  ShieldAlert,
  Send,
  Zap,
  Droplets,
  Wind,
  Wifi,
  Hammer,
  Sparkles,
  Building,
  UserCheck,
  ChevronDown,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

export default function WardenComplaints() {
  const { currentUser } = useAuth();
  const {
    complaints,
    updateComplaintStatus,
    technicians,
    showToast
  } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');

  // Modals
  const [actionTicket, setActionTicket] = useState(null);
  const [detailTicket, setDetailTicket] = useState(null);

  // Action Form
  const [formStatus, setFormStatus] = useState('In Progress');
  const [formStaff, setFormStaff] = useState('');
  const [formContact, setFormContact] = useState('');
  const [formNote, setFormNote] = useState('');

  // Filter complaints (defaults to complaints for warden's hostel)
  const filtered = complaints.filter((c) => {
    // If not matching search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = c.studentName?.toLowerCase().includes(q);
      const matchRoll = c.rollNo?.toLowerCase().includes(q);
      const matchRoom = c.roomNumber?.toLowerCase().includes(q);
      const matchId = c.id?.toLowerCase().includes(q);
      const matchTitle = c.title?.toLowerCase().includes(q);
      const matchStaff = c.assignedStaff?.toLowerCase().includes(q);
      if (!matchName && !matchRoll && !matchRoom && !matchId && !matchTitle && !matchStaff) return false;
    }

    if (selectedStatus !== 'All' && c.status !== selectedStatus) return false;
    if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
    if (selectedPriority !== 'All' && c.priority !== selectedPriority) return false;

    return true;
  });

  // Metrics
  const totalTickets = complaints.length;
  const pendingAssignment = complaints.filter((c) => c.status === 'Submitted' || c.assignedStaff === 'Unassigned').length;
  const inProgressCount = complaints.filter((c) => c.status === 'In Progress' || c.status === 'Assigned').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;
  const emergencyCount = complaints.filter((c) => c.priority === 'Emergency' && c.status !== 'Resolved').length;

  const handleOpenActionModal = (ticket) => {
    setActionTicket(ticket);
    setFormStatus(ticket.status === 'Submitted' ? 'Assigned' : ticket.status);
    setFormStaff(ticket.assignedStaff !== 'Unassigned' ? ticket.assignedStaff : technicians[0]?.name || '');
    setFormContact(ticket.assignedStaffContact || technicians[0]?.phone || '');
    setFormNote('');
  };

  const handleTechChange = (techName) => {
    setFormStaff(techName);
    const tech = technicians.find((t) => t.name === techName);
    if (tech) {
      setFormContact(tech.phone);
    }
  };

  const handleActionSubmit = (e) => {
    e.preventDefault();
    if (!actionTicket) return;

    updateComplaintStatus(
      actionTicket.id,
      formStatus,
      formStaff,
      formNote || `Warden updated status to ${formStatus} (Assigned: ${formStaff})`,
      formContact
    );

    setActionTicket(null);
  };

  return (
    <div className="space-y-6 animate-fade-in py-2">
      {/* ── Top Header Banner (Matches Student & Warden Light UI) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            Warden Maintenance Console • {assignedHostel}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Complaints &amp; Repairs Management
          </h1>
          <p className="text-xs text-slate-500">
            Dispatch maintenance technicians, review room repairs, monitor turn-around times, and track resolution sign-offs.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2 text-xs font-semibold text-teal-800 shadow-2xs">
            Active Tickets: <strong className="text-teal-900 font-bold">{inProgressCount + pendingAssignment}</strong>
          </span>
        </div>
      </div>

      {/* ── Operational Metric Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Logged</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalTickets}</p>
          <p className="text-[11px] text-slate-400">All hostel corridors</p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700">Emergency / High</span>
          <p className="text-2xl font-black text-rose-600 mt-1">{emergencyCount}</p>
          <p className="text-[11px] text-rose-700/80">Immediate attention</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Awaiting Tech</span>
          <p className="text-2xl font-black text-amber-600 mt-1">{pendingAssignment}</p>
          <p className="text-[11px] text-amber-700/80">Pending dispatch</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Under Repair</span>
          <p className="text-2xl font-black text-blue-600 mt-1">{inProgressCount}</p>
          <p className="text-[11px] text-blue-700/80">Staff on site / active</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Resolved Today</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">{resolvedCount}</p>
          <p className="text-[11px] text-emerald-700/80">Verified &amp; rated</p>
        </div>
      </div>

      {/* ── Filters & Search Toolbar ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by student, roll no, room, ticket ID, or issue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 font-semibold text-slate-700 focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted (New)</option>
              <option value="Assigned">Staff Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 font-semibold text-slate-700 focus:outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Air Conditioning">Air Conditioning</option>
              <option value="Electrical">Electrical</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Carpentry">Carpentry</option>
              <option value="Internet / Wi-Fi">Internet / Wi-Fi</option>
              <option value="Cleanliness">Cleanliness</option>
            </select>

            {/* Priority Filter */}
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 font-semibold text-slate-700 focus:outline-none"
            >
              <option value="All">All Priorities</option>
              <option value="Emergency">Emergency Only</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Table of Complaints ── */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Ticket</th>
                <th className="py-3 px-4">Resident / Room</th>
                <th className="py-3 px-4">Category &amp; Priority</th>
                <th className="py-3 px-4">Issue Summary</th>
                <th className="py-3 px-4">Assigned Technician</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    No complaint records found matching your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">
                      #{ticket.id}
                      <span className="block text-[10px] text-slate-400 font-normal font-sans">
                        {ticket.createdAt?.split(',')[0]}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{ticket.studentName}</div>
                      <div className="text-[11px] text-slate-500">
                        {ticket.rollNo} • <strong>{ticket.roomNumber}</strong> ({ticket.hostelName})
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 mb-1">
                        {ticket.category}
                      </span>
                      <div>
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            ticket.priority === 'Emergency'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200 animate-pulse'
                              : ticket.priority === 'High'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {ticket.priority}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4 max-w-xs">
                      <p className="font-bold text-slate-800 truncate" title={ticket.title}>
                        {ticket.title}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate" title={ticket.description}>
                        {ticket.description}
                      </p>
                    </td>

                    <td className="py-3 px-4">
                      {ticket.assignedStaff && ticket.assignedStaff !== 'Unassigned' ? (
                        <div>
                          <p className="font-semibold text-slate-800">{ticket.assignedStaff.split('(')[0]}</p>
                          <p className="text-[10px] text-teal-700 font-medium">{ticket.assignedStaffContact}</p>
                        </div>
                      ) : (
                        <span className="text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded text-[10px] border border-amber-200">
                          Unassigned
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <StatusBadge status={ticket.status} size="sm" />
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenActionModal(ticket)}
                          className="rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-blue-500 shadow-2xs"
                        >
                          Dispatch / Update
                        </button>
                        <button
                          onClick={() => setDetailTicket(ticket)}
                          className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          title="View Audit & Timeline"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── MODAL: WARDEN DISPATCH & STATUS UPDATE ── */}
      {actionTicket && (
        <Modal
          isOpen={!!actionTicket}
          onClose={() => setActionTicket(null)}
          title={`Manage Ticket #${actionTicket.id}`}
          subtitle={`${actionTicket.category} • ${actionTicket.studentName} (${actionTicket.roomNumber})`}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleActionSubmit} className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
              <h4 className="font-bold text-slate-900">{actionTicket.title}</h4>
              <p className="text-slate-600 text-[11px]">{actionTicket.description}</p>
              <div className="flex items-center gap-3 pt-1 text-[10px] text-slate-500">
                <span>Location: <strong>{actionTicket.specificLocation}</strong></span>
                <span>•</span>
                <span>Priority: <strong className="text-rose-600">{actionTicket.priority}</strong></span>
                <span>•</span>
                <span>Preferred slot: <strong>{actionTicket.preferredSlot}</strong></span>
              </div>
            </div>

            {/* Select Technician */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Assign Maintenance Technician *</label>
              <select
                value={formStaff}
                onChange={(e) => handleTechChange(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold focus:border-blue-500 focus:outline-none"
              >
                {technicians.map((t) => (
                  <option key={t.id} value={`${t.name} (${t.role})`}>
                    {t.name} — {t.role} ({t.phone})
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Ticket Progress Status *</label>
              <select
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold focus:border-blue-500 focus:outline-none"
              >
                <option value="Assigned">Staff Assigned (Dispatched)</option>
                <option value="In Progress">In Progress (Work Underway)</option>
                <option value="Resolved">Resolved (Completed &amp; Inspected)</option>
              </select>
            </div>

            {/* Note / Instruction */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Official Warden Remark / Instruction</label>
              <textarea
                rows={3}
                placeholder="e.g. Technician Ramesh Yadav directed to room B-811 with drainage replacement pipe. Resident confirmed available."
                value={formNote}
                onChange={(e) => setFormNote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActionTicket(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-500 shadow-xs"
              >
                Save &amp; Update Ticket
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ── MODAL: VIEW AUDIT & DETAIL ── */}
      {detailTicket && (
        <Modal
          isOpen={!!detailTicket}
          onClose={() => setDetailTicket(null)}
          title={`Ticket Audit #${detailTicket.id}`}
          subtitle={`${detailTicket.studentName} • ${detailTicket.hostelName} (${detailTicket.roomNumber})`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
              <h4 className="font-bold text-slate-900">{detailTicket.title}</h4>
              <p className="text-slate-600 leading-relaxed">{detailTicket.description}</p>
              {detailTicket.rating && (
                <div className="pt-2 border-t border-slate-200 flex items-center gap-2">
                  <span className="font-bold text-emerald-800">Resident Rating: {detailTicket.rating}/5</span>
                  {detailTicket.feedback && (
                    <span className="text-slate-500 italic">"{detailTicket.feedback}"</span>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-slate-800">Action &amp; Update Timeline</h5>
              <div className="space-y-2 border-l-2 border-blue-300 pl-4 ml-2">
                {detailTicket.updates?.map((u, idx) => (
                  <div key={idx} className="relative space-y-0.5">
                    <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-blue-600 border-2 border-white" />
                    <div className="flex items-center gap-2 text-[10px] text-slate-400">
                      <span className="font-bold text-slate-700">{u.author || 'Staff'}</span>
                      <span>• {u.timestamp}</span>
                    </div>
                    <p className="text-slate-700 bg-white p-2 rounded-lg border border-slate-100 shadow-2xs">
                      {u.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
