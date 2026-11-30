// src/pages/student/ComplaintsRepairs.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Wrench,
  Zap,
  Droplets,
  Wind,
  Wifi,
  Hammer,
  Sparkles,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  User,
  Phone,
  Star,
  MessageSquare,
  Send,
  Camera,
  ShieldCheck,
  Building,
  ShieldAlert,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

const CATEGORIES = [
  { id: 'All', label: 'All Issues', icon: Wrench },
  { id: 'Air Conditioning', label: 'Air Conditioning', icon: Wind, color: 'text-sky-700 bg-sky-50 border-sky-200' },
  { id: 'Electrical', label: 'Electrical & Power', icon: Zap, color: 'text-amber-700 bg-amber-50 border-amber-200' },
  { id: 'Plumbing', label: 'Plumbing & Water', icon: Droplets, color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { id: 'Carpentry', label: 'Carpentry & Locks', icon: Hammer, color: 'text-amber-900 bg-amber-50 border-amber-300' },
  { id: 'Internet / Wi-Fi', label: 'Wi-Fi & LAN', icon: Wifi, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  { id: 'Cleanliness', label: 'Housekeeping', icon: Sparkles, color: 'text-teal-700 bg-teal-50 border-teal-200' },
];

const PRESET_PHOTOS = [
  { label: 'AC Unit / Cooling Coil', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80' },
  { label: 'Power Socket / Switchboard', url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80' },
  { label: 'Plumbing / Washroom Fixture', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80' },
  { label: 'Door Lock / Wardrobe Hinge', url: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80' }
];

export default function ComplaintsRepairs() {
  const { currentUser } = useAuth();
  const {
    complaints,
    submitComplaint,
    cancelComplaint,
    addComplaintRating,
    addComplaintFollowupNote,
    showToast
  } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const studentName = currentUser?.name || 'L Jithesh';
  const currentHostel = currentUser?.hostelName || 'Hostel BS13';
  const currentRoom = currentUser?.room || 'B-811';

  // Filters & State
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'active' | 'resolved'
  const [searchQuery, setSearchQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState('room'); // 'room' | 'mine' | 'all'

  // Modals
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [feedbackComplaint, setFeedbackComplaint] = useState(null);
  const [starRating, setStarRating] = useState(5);
  const [feedbackNote, setFeedbackNote] = useState('');

  // Follow-up Note in Detail Modal
  const [newFollowupText, setNewFollowupText] = useState('');

  // New Complaint Form
  const [formData, setFormData] = useState({
    title: '',
    category: 'Air Conditioning',
    priority: 'Medium',
    specificLocation: 'Main Study Area (Window Side)',
    description: '',
    preferredSlot: 'Morning (09:00 AM - 12:00 PM)',
    entryConsentWithGuard: true,
    photoUrl: ''
  });

  // Filter complaints
  const filteredComplaints = complaints.filter((c) => {
    // Scope filter
    if (scopeFilter === 'room') {
      const isMyRoom = c.roomNumber === currentRoom && c.hostelName === currentHostel;
      const isMyRoll = c.rollNo === regNo;
      if (!isMyRoom && !isMyRoll) return false;
    } else if (scopeFilter === 'mine') {
      if (c.rollNo !== regNo && c.studentName !== studentName) return false;
    }

    // Category
    if (selectedCategory !== 'All' && c.category !== selectedCategory) {
      return false;
    }

    // Status Tab
    if (statusFilter === 'active' && c.status === 'Resolved') return false;
    if (statusFilter === 'resolved' && c.status !== 'Resolved') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = c.title?.toLowerCase().includes(q);
      const matchDesc = c.description?.toLowerCase().includes(q);
      const matchId = c.id?.toLowerCase().includes(q);
      const matchStaff = c.assignedStaff?.toLowerCase().includes(q);
      const matchRoom = c.roomNumber?.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchId && !matchStaff && !matchRoom) return false;
    }

    return true;
  });

  // Metrics
  const myRoomComplaints = complaints.filter(
    (c) => (c.roomNumber === currentRoom && c.hostelName === currentHostel) || c.rollNo === regNo
  );
  const activeCount = myRoomComplaints.filter((c) => c.status !== 'Resolved').length;
  const resolvedCount = myRoomComplaints.filter((c) => c.status === 'Resolved').length;
  const emergencyCount = myRoomComplaints.filter((c) => c.priority === 'Emergency' && c.status !== 'Resolved').length;

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      showToast('Please provide both an issue title and description.', 'warning');
      return;
    }

    submitComplaint({
      studentId: currentUser?.id || 'std-12400002',
      studentName: studentName,
      rollNo: regNo,
      hostelName: currentHostel,
      roomNumber: currentRoom,
      ...formData
    });

    setIsNewModalOpen(false);
    setFormData({
      title: '',
      category: 'Air Conditioning',
      priority: 'Medium',
      specificLocation: 'Main Study Area (Window Side)',
      description: '',
      preferredSlot: 'Morning (09:00 AM - 12:00 PM)',
      entryConsentWithGuard: true,
      photoUrl: ''
    });
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedbackComplaint) return;
    addComplaintRating(feedbackComplaint.id, starRating, feedbackNote);
    setFeedbackComplaint(null);
    setFeedbackNote('');
    setStarRating(5);
  };

  const handleAddFollowup = (complaintId) => {
    if (!newFollowupText.trim()) return;
    addComplaintFollowupNote(complaintId, `${studentName} (Resident)`, newFollowupText.trim());
    setNewFollowupText('');
    const updated = complaints.find((c) => c.id === complaintId);
    if (updated) setSelectedComplaint(updated);
  };

  const getCategoryMeta = (catName) => {
    return CATEGORIES.find((c) => c.id === catName) || { icon: Wrench, color: 'text-slate-700 bg-slate-100 border-slate-200' };
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matches Student Dashboard & Room Availability) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {currentHostel} • Room {currentRoom} Maintenance Desk
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Complaints &amp; Repairs
          </h1>
          <p className="text-xs text-slate-500">
            Log room fixtures, electrical maintenance, Wi-Fi connectivity, or AC servicing with live technician tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsNewModalOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Lodge New Complaint</span>
          </button>
          <button
            onClick={() => navigate('/student/warden')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Phone className="h-3.5 w-3.5 text-slate-500" />
            <span>Contact Warden</span>
          </button>
        </div>
      </div>

      {/* ── 4 Compact Stat Boxes (Matches rest of website) ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Room Tickets</span>
          <p className="mt-1 text-2xl font-bold text-slate-900">{myRoomComplaints.length}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Recorded for Room {currentRoom}</p>
        </div>

        <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/40 to-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">In Progress / Assigned</span>
          <p className="mt-1 text-2xl font-bold text-amber-600">{activeCount}</p>
          <p className="text-[11px] text-amber-700/80 mt-0.5">Technicians active</p>
        </div>

        <div className="rounded-2xl border border-teal-200/70 bg-gradient-to-br from-teal-50/40 to-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Resolved &amp; Closed</span>
          <p className="mt-1 text-2xl font-bold text-teal-600">{resolvedCount}</p>
          <p className="text-[11px] text-teal-700/80 mt-0.5">Inspected &amp; verified</p>
        </div>

        <div className="rounded-2xl border border-rose-200/70 bg-gradient-to-br from-rose-50/40 to-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700">Emergency Priority</span>
          <p className="mt-1 text-2xl font-bold text-rose-600">{emergencyCount}</p>
          <p className="text-[11px] text-rose-700/80 mt-0.5">Immediate escalation</p>
        </div>
      </div>

      {/* ── Filters & Search Toolbar ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ticket #, issue, staff, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          {/* Scope & Status Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs">
              <button
                onClick={() => setScopeFilter('room')}
                className={`rounded-lg px-3 py-1 font-semibold transition-all ${
                  scopeFilter === 'room' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Room {currentRoom}
              </button>
              <button
                onClick={() => setScopeFilter('mine')}
                className={`rounded-lg px-3 py-1 font-semibold transition-all ${
                  scopeFilter === 'mine' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                My Tickets
              </button>
              <button
                onClick={() => setScopeFilter('all')}
                className={`rounded-lg px-3 py-1 font-semibold transition-all ${
                  scopeFilter === 'all' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs">
              <button
                onClick={() => setStatusFilter('all')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
                  statusFilter === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({filteredComplaints.length})
              </button>
              <button
                onClick={() => setStatusFilter('active')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
                  statusFilter === 'active' ? 'bg-white text-amber-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setStatusFilter('resolved')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
                  statusFilter === 'resolved' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Resolved
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Complaints Tickets List ── */}
      {filteredComplaints.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-800">No Tickets Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {searchQuery
              ? `No maintenance requests matching "${searchQuery}".`
              : 'There are currently no maintenance tickets under this filter.'}
          </p>
          <button
            onClick={() => setIsNewModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create New Request</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredComplaints.map((item) => {
            const catMeta = getCategoryMeta(item.category);
            const CatIcon = catMeta.icon;

            const isEmergency = item.priority === 'Emergency';
            const isHigh = item.priority === 'High';

            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs hover:border-teal-300 transition-all duration-200 space-y-3"
              >
                {/* Header row: ID, Category, Priority, Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                      #{item.id}
                    </span>

                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${catMeta.color}`}>
                      <CatIcon className="h-3 w-3" />
                      <span>{item.category}</span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                        isEmergency
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : isHigh
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : item.priority === 'Medium'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {isEmergency && <ShieldAlert className="h-3 w-3 text-rose-600" />}
                      <span>{item.priority} Priority</span>
                    </span>

                    <span className="text-[11px] text-slate-400">
                      • {item.hostelName} ({item.roomNumber})
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusBadge status={item.status} size="sm" />
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-[11px] text-slate-500">
                      <span>Location: <strong>{item.specificLocation || 'Room Area'}</strong></span>
                      <span>•</span>
                      <span>Preferred: <strong>{item.preferredSlot || 'Morning'}</strong></span>
                      <span>•</span>
                      <span>Reported: {item.createdAt}</span>
                    </div>
                  </div>

                  {/* Photo thumbnail */}
                  {item.photoUrl && (
                    <img
                      src={item.photoUrl}
                      alt="Attachment"
                      className="h-20 w-24 rounded-xl object-cover border border-slate-200 shadow-2xs hover:scale-105 transition-transform cursor-pointer shrink-0"
                      onClick={() => setSelectedComplaint(item)}
                      title="Click to view"
                    />
                  )}
                </div>

                {/* Assigned Staff Box & Action Buttons */}
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-800">
                      <User className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        {item.assignedStaff && item.assignedStaff !== 'Unassigned'
                          ? item.assignedStaff
                          : 'Assigned Staff: Pending Allocation'}
                      </p>
                      {item.assignedStaffContact && (
                        <p className="text-[11px] text-teal-700 font-medium">
                          Contact: {item.assignedStaffContact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => setSelectedComplaint(item)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-teal-600" />
                      <span>Timeline ({item.updates?.length || 0})</span>
                    </button>

                    {item.status === 'Resolved' && !item.rating && (
                      <button
                        onClick={() => {
                          setFeedbackComplaint(item);
                          setStarRating(5);
                          setFeedbackNote('');
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs transition-colors"
                      >
                        <Star className="h-3 w-3 fill-white" />
                        <span>Rate Repair</span>
                      </button>
                    )}

                    {item.status === 'Resolved' && item.rating && (
                      <div className="inline-flex items-center gap-1 rounded-xl bg-teal-50 border border-teal-200 px-2.5 py-1 text-xs font-bold text-teal-800">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                        <span>Rated {item.rating}/5</span>
                      </div>
                    )}

                    {item.status === 'Submitted' && item.rollNo === regNo && (
                      <button
                        onClick={() => cancelComplaint(item.id)}
                        className="rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors"
                      >
                        Withdraw
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── MODAL 1: LODGE NEW COMPLAINT ── */}
      <Modal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        title="Lodge Maintenance Request"
        subtitle={`Hostel BS13 • Room ${currentRoom} • Lovely Professional University`}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-3.5 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 flex items-center justify-between text-slate-700">
            <div>
              <span className="font-bold">{studentName}</span> ({regNo})
            </div>
            <div>
              <strong>{currentHostel}</strong> • Room <strong>{currentRoom}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Issue Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
              >
                <option value="Air Conditioning">Air Conditioning &amp; Cooling</option>
                <option value="Electrical">Electrical, Lights &amp; Sockets</option>
                <option value="Plumbing">Plumbing, Taps &amp; Washroom</option>
                <option value="Carpentry">Carpentry, Almirah &amp; Door Locks</option>
                <option value="Internet / Wi-Fi">Internet &amp; LAN Network</option>
                <option value="Cleanliness">Cleanliness &amp; Pest Control</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Priority Urgency *</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
              >
                <option value="Low">Low (Routine Upkeep)</option>
                <option value="Medium">Medium (Standard - within 24 hrs)</option>
                <option value="High">High (Disruption - within 6 hrs)</option>
                <option value="Emergency">Emergency (Immediate Hazard / Water / Spark)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Specific Location in Room *</label>
            <input
              type="text"
              value={formData.specificLocation}
              onChange={(e) => setFormData({ ...formData, specificLocation: e.target.value })}
              placeholder="e.g. Study Desk Bed A, Attached Washroom, Balcony Ledge"
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Problem Title / Summary *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Split AC whistling noise when cooling is set under 24°C"
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Detailed Description *</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe symptoms, when it started, and specific instructions for maintenance staff..."
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Preferred Inspection Slot</label>
              <select
                value={formData.preferredSlot}
                onChange={(e) => setFormData({ ...formData, preferredSlot: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
              >
                <option value="Morning (09:00 AM - 12:00 PM)">Morning (09:00 AM - 12:00 PM)</option>
                <option value="Afternoon (01:00 PM - 04:00 PM)">Afternoon (01:00 PM - 04:00 PM)</option>
                <option value="Evening (04:00 PM - 07:00 PM)">Evening (04:00 PM - 07:00 PM)</option>
                <option value="Any Time (Emergency Staff Allowed)">Any Time (Emergency Allowed)</option>
              </select>
            </div>

            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.entryConsentWithGuard}
                  onChange={(e) => setFormData({ ...formData, entryConsentWithGuard: e.target.checked })}
                  className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 h-4 w-4"
                />
                <span className="text-[11px] text-slate-700 font-medium">
                  Allow entry with security guard if resident is in class
                </span>
              </label>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Photo Attachment (Optional)</label>
            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              {PRESET_PHOTOS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFormData({ ...formData, photoUrl: p.url })}
                  className={`text-[11px] rounded-lg px-2.5 py-1 border transition-all ${
                    formData.photoUrl === p.url
                      ? 'bg-teal-50 border-teal-500 text-teal-800 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <input
              type="url"
              value={formData.photoUrl}
              onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
              placeholder="Or paste image link..."
              className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsNewModalOpen(false)}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs"
            >
              Submit Ticket
            </button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL 2: TIMELINE & AUDIT ── */}
      {selectedComplaint && (
        <Modal
          isOpen={!!selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
          title={`Ticket #${selectedComplaint.id} Details`}
          subtitle={`${selectedComplaint.category} • ${selectedComplaint.hostelName} Room ${selectedComplaint.roomNumber}`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900">{selectedComplaint.title}</h4>
                <StatusBadge status={selectedComplaint.status} size="sm" />
              </div>
              <p className="text-slate-600 leading-relaxed">{selectedComplaint.description}</p>
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-500 pt-0.5">
                <span>Location: <strong>{selectedComplaint.specificLocation}</strong></span>
                <span>•</span>
                <span>Assigned: <strong>{selectedComplaint.assignedStaff || 'Unassigned'}</strong></span>
              </div>
            </div>

            {selectedComplaint.photoUrl && (
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                <img
                  src={selectedComplaint.photoUrl}
                  alt="Attachment"
                  className="max-h-56 w-full object-contain mx-auto"
                />
              </div>
            )}

            <div className="space-y-2">
              <h5 className="font-bold text-slate-800 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-teal-600" />
                <span>Service Updates &amp; Notes</span>
              </h5>

              <div className="space-y-2 border-l-2 border-teal-200 pl-3.5 ml-1.5">
                {selectedComplaint.updates?.map((up, i) => (
                  <div key={i} className="relative space-y-0.5">
                    <div className="absolute -left-[19px] top-1 h-2 w-2 rounded-full bg-teal-600 border-2 border-white" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800">{up.author || 'Staff'}</span>
                      <span className="text-[10px] text-slate-400">• {up.timestamp}</span>
                    </div>
                    <p className="text-slate-600 bg-white p-2 rounded-lg border border-slate-100 shadow-2xs">
                      {up.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <label className="block font-bold text-slate-700">Add Resident Comment</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. I am in the room right now if technician is free..."
                  value={newFollowupText}
                  onChange={(e) => setNewFollowupText(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 p-2 text-xs focus:border-teal-500 focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddFollowup(selectedComplaint.id);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => handleAddFollowup(selectedComplaint.id)}
                  className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs flex items-center gap-1"
                >
                  <Send className="h-3 w-3" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* ── MODAL 3: RATE REPAIR ── */}
      {feedbackComplaint && (
        <Modal
          isOpen={!!feedbackComplaint}
          onClose={() => setFeedbackComplaint(null)}
          title="Rate Repair Resolution"
          subtitle={`Ticket #${feedbackComplaint.id} • ${feedbackComplaint.assignedStaff}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleFeedbackSubmit} className="space-y-3.5 text-xs">
            <p className="text-slate-600">
              Please rate your satisfaction with the repair quality and timeliness:
            </p>

            <div className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 rounded-xl border border-slate-100">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setStarRating(num)}
                  className="p-1 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`h-6 w-6 ${
                      num <= starRating
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Feedback Comments</label>
              <textarea
                rows={3}
                placeholder="e.g. Technician arrived on time and replaced the drainage pipe cleanly."
                value={feedbackNote}
                onChange={(e) => setFeedbackNote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-2 text-xs focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setFeedbackComplaint(null)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Skip
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-2xs"
              >
                Submit Rating
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
