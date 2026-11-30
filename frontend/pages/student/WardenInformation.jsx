// src/pages/student/WardenInformation.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PhoneCall,
  User,
  Building,
  Mail,
  Phone,
  Clock,
  MapPin,
  Calendar,
  ShieldCheck,
  Award,
  BookOpen,
  MessageSquare,
  CheckCircle2,
  Search,
  Plus,
  Send,
  HeartHandshake,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenInformation() {
  const { currentUser } = useAuth();
  const {
    wardens,
    appointments,
    bookWardenAppointment,
    cancelWardenAppointment,
    emergencyHelplines,
    showToast
  } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const studentName = currentUser?.name || 'L Jithesh';
  const currentHostel = currentUser?.hostelName || 'Hostel BS13';

  // Primary assigned warden
  const myWarden = wardens.find((w) => w.assignedHostelName === currentHostel && w.role === 'warden') || wardens[0];

  // Filters
  const [selectedHostel, setSelectedHostel] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'directory' | 'appointments' | 'emergency'

  // Modals
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [queryModalOpen, setQueryModalOpen] = useState(false);
  const [detailWardenModal, setDetailWardenModal] = useState(null);

  // Appointment Form
  const [targetWardenId, setTargetWardenId] = useState(myWarden?.id || 'wrd-1');
  const [aptDate, setAptDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [aptTimeSlot, setAptTimeSlot] = useState('04:30 PM - 05:00 PM');
  const [aptPurpose, setAptPurpose] = useState('Academic equipment & desk permission');
  const [aptNotes, setAptNotes] = useState('');

  // Query Form
  const [querySubject, setQuerySubject] = useState('');
  const [queryMessage, setQueryMessage] = useState('');

  // Filtered wardens
  const filteredWardens = wardens.filter((w) => {
    if (selectedHostel !== 'All' && w.assignedHostelName !== selectedHostel) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = w.name?.toLowerCase().includes(q);
      const matchDept = w.department?.toLowerCase().includes(q);
      const matchHostel = w.assignedHostelName?.toLowerCase().includes(q);
      const matchRole = w.designation?.toLowerCase().includes(q);
      if (!matchName && !matchDept && !matchHostel && !matchRole) return false;
    }
    return true;
  });

  // Student appointments
  const myAppointments = appointments.filter(
    (a) => a.studentId === currentUser?.id || a.rollNo === regNo
  );

  const handleBookAppointment = (e) => {
    e.preventDefault();
    const targetW = wardens.find((w) => w.id === targetWardenId) || myWarden;

    bookWardenAppointment({
      studentId: currentUser?.id || 'std-12400002',
      studentName,
      rollNo: regNo,
      wardenId: targetW.id,
      wardenName: targetW.name,
      hostelName: targetW.assignedHostelName,
      date: aptDate,
      timeSlot: aptTimeSlot,
      purpose: aptPurpose,
      meetingLocation: targetW.officeLocation,
      studentNotes: aptNotes
    });

    setAppointmentModalOpen(false);
    setAptNotes('');
  };

  const handleSendQuery = (e) => {
    e.preventDefault();
    if (!querySubject.trim() || !queryMessage.trim()) {
      showToast('Please provide both subject and message.', 'warning');
      return;
    }
    showToast(`Inquiry dispatched to ${myWarden?.name}'s office desk.`, 'success');
    setQueryModalOpen(false);
    setQuerySubject('');
    setQueryMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matches rest of student portal) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {currentHostel} • Residential Welfare &amp; Administration
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Warden Information
          </h1>
          <p className="text-xs text-slate-500">
            Direct access to your Chief Warden, office visiting schedules, appointment booking, and emergency contacts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => {
              setTargetWardenId(myWarden?.id || 'wrd-1');
              setAppointmentModalOpen(true);
            }}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Office Slot</span>
          </button>
          <button
            onClick={() => setQueryModalOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <MessageSquare className="h-3.5 w-3.5 text-slate-500" />
            <span>Send Query</span>
          </button>
        </div>
      </div>

      {/* ── Navigation Tabs ── */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('overview')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
            activeTab === 'overview'
              ? 'bg-teal-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          My Assigned Warden
        </button>
        <button
          onClick={() => setActiveTab('directory')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
            activeTab === 'directory'
              ? 'bg-teal-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          All Hostels Directory ({wardens.length})
        </button>
        <button
          onClick={() => setActiveTab('appointments')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
            activeTab === 'appointments'
              ? 'bg-teal-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          My Appointments ({myAppointments.length})
        </button>
        <button
          onClick={() => setActiveTab('emergency')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
            activeTab === 'emergency'
              ? 'bg-teal-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          24/7 Rapid Emergency Desk
        </button>
      </div>

      {/* ── TAB 1: OVERVIEW / MY ASSIGNED WARDEN SPOTLIGHT ── */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* Main Profile Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <img
                  src={myWarden?.avatar}
                  alt={myWarden?.name}
                  className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                />

                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                      Primary Assigned Warden
                    </span>
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800 border border-blue-200">
                      {myWarden?.assignedHostelName}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    {myWarden?.name}
                  </h2>
                  <p className="text-xs font-semibold text-teal-700">
                    {myWarden?.designation} • {myWarden?.department}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {myWarden?.qualifications}
                  </p>
                </div>
              </div>

              {/* Status & Action */}
              <div className="flex sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto justify-between sm:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-emerald-50 border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{myWarden?.status || 'Available in Office'}</span>
                </span>

                <button
                  onClick={() => {
                    setTargetWardenId(myWarden?.id);
                    setAppointmentModalOpen(true);
                  }}
                  className="rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs transition-colors"
                >
                  Schedule Slot
                </button>
              </div>
            </div>

            {/* Quick Contact & Office Hours */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Clock className="h-3 w-3 text-teal-600" /> Visiting Hours
                </span>
                <p className="text-xs font-bold text-slate-800">{myWarden?.officeHours}</p>
                <p className="text-[11px] text-slate-500">Weekend: {myWarden?.weekendHours}</p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-teal-600" /> Office Location
                </span>
                <p className="text-xs font-bold text-slate-800">{myWarden?.officeLocation}</p>
                <p className="text-[11px] text-teal-700 font-semibold">{myWarden?.intercom}</p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Phone className="h-3 w-3 text-teal-600" /> Direct Calling
                </span>
                <a
                  href={`tel:${myWarden?.phone}`}
                  className="text-xs font-bold text-teal-700 hover:underline block"
                >
                  {myWarden?.phone}
                </a>
                <p className="text-[11px] text-rose-600 font-semibold">
                  Hotline: {myWarden?.emergencyPhone}
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Mail className="h-3 w-3 text-teal-600" /> Official Email
                </span>
                <a
                  href={`mailto:${myWarden?.email}`}
                  className="text-xs font-bold text-teal-700 hover:underline block truncate"
                >
                  {myWarden?.email}
                </a>
                <p className="text-[11px] text-slate-500 truncate">{myWarden?.alternateEmail}</p>
              </div>
            </div>

            {/* Bio & Jurisdiction */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-teal-600" />
                  <span>Administrative Role &amp; Mentorship</span>
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/60 p-3 rounded-xl border border-slate-100">
                  {myWarden?.bio}
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Award className="h-4 w-4 text-amber-500" />
                  <span>{myWarden?.experience}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                  <span>Jurisdiction &amp; Sanctioning Authority</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {myWarden?.jurisdiction?.map((jur, i) => (
                    <li key={i} className="flex items-start gap-2 bg-slate-50/60 p-2 rounded-lg border border-slate-100">
                      <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{jur}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Assistant Wardens */}
            {myWarden?.assistantWardens && myWarden.assistantWardens.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <HeartHandshake className="h-3.5 w-3.5 text-teal-600" />
                  <span>Assistant Wardens &amp; Duty Officers ({currentHostel})</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {myWarden.assistantWardens.map((asst, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <p className="font-bold text-slate-800">{asst.name}</p>
                        <p className="text-[11px] text-slate-500">{asst.role}</p>
                      </div>
                      <a
                        href={`tel:${asst.phone}`}
                        className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-teal-700 hover:bg-slate-50 flex items-center gap-1 shadow-2xs"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{asst.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 2: ALL HOSTELS DIRECTORY ── */}
      {activeTab === 'directory' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search warden by name, department, or hostel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs">
              {['All', 'Hostel BS13', 'Nilgiri Hall of Residence', 'Himalaya International Residence'].map((h) => (
                <button
                  key={h}
                  onClick={() => setSelectedHostel(h)}
                  className={`rounded-xl px-3 py-1.5 font-semibold whitespace-nowrap transition-all ${
                    selectedHostel === h
                      ? 'bg-teal-600 text-white shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {h === 'All' ? 'All Residences' : h.split(' ')[0] + ' ' + (h.split(' ')[1] || '')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredWardens.map((warden) => (
              <div
                key={warden.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs hover:border-teal-300 transition-all duration-200 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={warden.avatar}
                        alt={warden.name}
                        className="h-14 w-14 rounded-xl object-cover border border-slate-200 shadow-2xs"
                      />
                      <div>
                        <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                          {warden.assignedHostelName}
                        </span>
                        <h3 className="font-bold text-sm text-slate-900 mt-1">{warden.name}</h3>
                        <p className="text-[11px] text-slate-500 truncate max-w-xs">{warden.designation}</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800 shrink-0">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{warden.status}</span>
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {warden.bio}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-slate-600">
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Visiting Hours</span>
                      <span className="font-semibold text-slate-800">{warden.officeHours}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Office Cabin</span>
                      <span className="font-semibold text-slate-800">{warden.officeLocation.split(',')[0]}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
                  <a
                    href={`tel:${warden.phone}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline"
                  >
                    <Phone className="h-3 w-3" />
                    <span>{warden.phone}</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setTargetWardenId(warden.id);
                        setAppointmentModalOpen(true);
                      }}
                      className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs"
                    >
                      Book Slot
                    </button>
                    <button
                      onClick={() => setDetailWardenModal(warden)}
                      className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB 3: MY APPOINTMENTS ── */}
      {activeTab === 'appointments' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Scheduled In-Person Warden Appointments</h3>
              <p className="text-xs text-slate-500">Official scheduled meetings with hostel wardens</p>
            </div>
            <button
              onClick={() => {
                setTargetWardenId(myWarden?.id || 'wrd-1');
                setAppointmentModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Book New Slot</span>
            </button>
          </div>

          {myAppointments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center space-y-2">
              <Calendar className="h-8 w-8 text-slate-300 mx-auto" />
              <p className="text-xs font-bold text-slate-700">No scheduled appointments found.</p>
              <p className="text-[11px] text-slate-400">
                You can reserve an office slot during official visiting hours.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {myAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        #{apt.id}
                      </span>
                      <h4 className="font-bold text-sm text-slate-900">
                        Meeting with {apt.wardenName}
                      </h4>
                      <span className="text-xs text-teal-700 font-semibold">({apt.hostelName})</span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                        apt.status === 'Confirmed'
                          ? 'bg-teal-50 text-teal-800 border-teal-200'
                          : apt.status === 'Cancelled'
                          ? 'bg-rose-50 text-rose-800 border-rose-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      <span>{apt.status}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-slate-700">
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Scheduled Date</span>
                      <span className="font-bold text-slate-900">{apt.date}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Time Slot</span>
                      <span className="font-bold text-teal-700">{apt.timeSlot}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] font-bold uppercase">Meeting Location</span>
                      <span className="font-semibold text-slate-900">{apt.meetingLocation}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <p className="text-slate-800">
                      <strong>Purpose:</strong> {apt.purpose}
                    </p>
                    {apt.wardenRemarks && (
                      <p className="text-teal-800 text-[11px] bg-teal-50/70 p-2 rounded-lg border border-teal-100">
                        <strong>Warden Note:</strong> {apt.wardenRemarks}
                      </p>
                    )}
                  </div>

                  {apt.status === 'Confirmed' && (
                    <div className="flex justify-end pt-2 border-t border-slate-100">
                      <button
                        onClick={() => cancelWardenAppointment(apt.id)}
                        className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors"
                      >
                        Cancel Appointment
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB 4: 24/7 RAPID EMERGENCY DESK ── */}
      {activeTab === 'emergency' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-rose-900">Campus Emergency Protocol</h3>
              <p className="text-xs text-rose-700 mt-0.5">
                In medical emergencies, security incidents, or ragging issues, contact these round-the-clock desks immediately.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {emergencyHelplines?.map((help, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2.5 hover:border-teal-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 uppercase tracking-wide">
                    {help.category}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">{help.alt}</span>
                </div>

                <h4 className="text-xs font-bold text-slate-900">{help.title}</h4>

                <a
                  href={`tel:${help.phone}`}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-2xs transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call {help.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MODAL 1: BOOK IN-PERSON APPOINTMENT ── */}
      <Modal
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
        title="Schedule In-Person Meeting"
        subtitle={`Hostel BS13 • Resident: ${studentName} (${regNo})`}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleBookAppointment} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Select Warden / Officer *</label>
            <select
              value={targetWardenId}
              onChange={(e) => setTargetWardenId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
            >
              {wardens.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} — {w.designation} ({w.assignedHostelName})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Appointment Date *</label>
              <input
                type="date"
                value={aptDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setAptDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold focus:border-teal-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Visiting Time Slot *</label>
              <select
                value={aptTimeSlot}
                onChange={(e) => setAptTimeSlot(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold focus:border-teal-500 focus:outline-none"
              >
                <option value="04:00 PM - 04:30 PM">04:00 PM - 04:30 PM</option>
                <option value="04:30 PM - 05:00 PM">04:30 PM - 05:00 PM</option>
                <option value="05:00 PM - 05:30 PM">05:00 PM - 05:30 PM</option>
                <option value="05:30 PM - 06:00 PM">05:30 PM - 06:00 PM</option>
                <option value="06:00 PM - 06:30 PM">06:00 PM - 06:30 PM</option>
                <option value="06:30 PM - 07:00 PM">06:30 PM - 07:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Purpose of Meeting *</label>
            <input
              type="text"
              value={aptPurpose}
              onChange={(e) => setAptPurpose(e.target.value)}
              placeholder="e.g. Mutual room shifting consent, academic lab permission"
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Additional Notes</label>
            <textarea
              rows={3}
              value={aptNotes}
              onChange={(e) => setAptNotes(e.target.value)}
              placeholder="Brief details about what you need endorsed or discussed..."
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setAppointmentModalOpen(false)}
              className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-2xs"
            >
              Confirm Appointment
            </button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL 2: SEND DIRECT INQUIRY ── */}
      <Modal
        isOpen={queryModalOpen}
        onClose={() => setQueryModalOpen(false)}
        title={`Message to ${myWarden?.name}`}
        subtitle={`Chief Warden Office • ${currentHostel}`}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSendQuery} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Subject *</label>
            <input
              type="text"
              value={querySubject}
              onChange={(e) => setQuerySubject(e.target.value)}
              placeholder="e.g. Weekend gate pass clarification"
              className="w-full rounded-xl border border-slate-200 p-2 text-xs focus:border-teal-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Message *</label>
            <textarea
              rows={4}
              value={queryMessage}
              onChange={(e) => setQueryMessage(e.target.value)}
              placeholder="Type your message respectfully. Warden desk typically replies within 24 hours..."
              className="w-full rounded-xl border border-slate-200 p-2 text-xs focus:border-teal-500 focus:outline-none"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setQueryModalOpen(false)}
              className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-2xs flex items-center gap-1.5"
            >
              <Send className="h-3 w-3" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL 3: FULL WARDEN DETAIL PROFILE ── */}
      {detailWardenModal && (
        <Modal
          isOpen={!!detailWardenModal}
          onClose={() => setDetailWardenModal(null)}
          title={detailWardenModal.name}
          subtitle={`${detailWardenModal.designation} • ${detailWardenModal.assignedHostelName}`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3.5 border-b border-slate-100 pb-3">
              <img
                src={detailWardenModal.avatar}
                alt={detailWardenModal.name}
                className="h-16 w-16 rounded-xl object-cover border border-slate-200 shadow-2xs"
              />
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-slate-900">{detailWardenModal.name}</h4>
                <p className="font-semibold text-teal-700">{detailWardenModal.department}</p>
                <p className="text-slate-500">{detailWardenModal.qualifications}</p>
                <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  {detailWardenModal.status}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="font-bold text-slate-800">Biography</h5>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                {detailWardenModal.bio}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Office Location</span>
                <span className="font-semibold text-slate-800">{detailWardenModal.officeLocation}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Visiting Hours</span>
                <span className="font-semibold text-slate-800">{detailWardenModal.officeHours}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Direct Phone</span>
                <span className="font-semibold text-teal-700">{detailWardenModal.phone}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Email</span>
                <span className="font-semibold text-teal-700">{detailWardenModal.email}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="font-bold text-slate-800">Key Jurisdictions</h5>
              <ul className="space-y-1">
                {detailWardenModal.jurisdiction?.map((jur, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="h-3 w-3 text-teal-600 shrink-0" />
                    <span>{jur}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
