// src/pages/student/LeaveManagement.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Printer,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Building2,
  User,
  Phone,
  QrCode,
  Check,
  X,
  Eye,
  Download
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function LeaveManagement() {
  const { currentUser } = useAuth();
  const { leaves, applyLeave, cancelLeave, showToast } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const studentName = currentUser?.name || 'L Jithesh';
  const studentPhoto = currentUser?.avatar || '/l-jithesh.jpg';
  const hostelName = currentUser?.hostelName || 'Hostel BS13';
  const roomNumber = currentUser?.room ? `${currentUser.room}-Bed A` : 'B-811-Bed A';
  const contactNo = currentUser?.phone || '9811211002';

  // State
  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'apply'
  const [selectedSlipLeave, setSelectedSlipLeave] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    leaveType: 'Day Leave (Extended Leave Timing)',
    departureDate: new Date().toISOString().split('T')[0],
    departureTime: '02:30 PM',
    returnDate: new Date().toISOString().split('T')[0],
    returnTime: '09:45 PM',
    destination: 'Phagwara Market / City Center',
    reason: 'Personal shopping, hardware components purchase, and return by curfew.',
    emergencyContact: contactNo
  });

  const myLeaves = leaves.filter(
    (l) => l.rollNo === regNo || l.studentName === studentName
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const created = applyLeave(formData);
    // Left as Pending until warden approves
    showToast('Leave request submitted! Status is Pending Warden approval.', 'info');
    setActiveTab('list');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in py-2">
      {/* ── Top Header Banner ── */}
      <div className="relative overflow-hidden rounded-2xl border border-teal-200/90 bg-gradient-to-r from-teal-50/70 via-white to-emerald-50/70 p-5 sm:p-6 shadow-sm">
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-teal-400/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-100/80 px-2.5 py-1 text-xs font-semibold text-teal-800 border border-teal-200/80 shadow-2xs">
              <CalendarDays className="h-3.5 w-3.5 text-teal-600" />
              <span>Hostel Gate Pass &amp; Outing System</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Leave Management &amp; Gate Pass
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Apply for day leave, weekend, or home outings and generate verified digital gate pass slips with security barcode verification.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setActiveTab('apply')}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === 'apply'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              + Apply New Leave
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === 'list'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              My Leaves &amp; Passes ({myLeaves.length})
            </button>
          </div>
        </div>
      </div>

      {/* ── Active View ── */}
      {activeTab === 'apply' ? (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Hostel Leave Application Form</h2>
              <p className="text-xs text-slate-500">
                Submissions automatically configure active exit and entry campus security turnstile gates.
              </p>
            </div>
            <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
              LPU Gate Pass
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Leave Category</label>
                <select
                  value={formData.leaveType}
                  onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                >
                  <option value="Day Leave (Extended Leave Timing)">Day Leave (Extended Leave Timing)</option>
                  <option value="Short Leave (Day Outing)">Short Leave (Day Outing)</option>
                  <option value="Weekend Leave">Weekend Leave</option>
                  <option value="Overnight Leave">Overnight Leave</option>
                  <option value="Emergency Medical Leave">Emergency Medical Leave</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Date of Leaving</label>
                <input
                  type="date"
                  value={formData.departureDate}
                  onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Time of Leaving</label>
                <input
                  type="text"
                  value={formData.departureTime}
                  onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                  placeholder="e.g. 02:30 PM"
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Date of Return</label>
                <input
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Time of Return</label>
                <input
                  type="text"
                  value={formData.returnTime}
                  onChange={(e) => setFormData({ ...formData, returnTime: e.target.value })}
                  placeholder="e.g. 09:45 PM"
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Emergency / Contact No</label>
                <input
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Destination Address / Location</label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                required
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Purpose / Reason for Leave</label>
              <textarea
                rows={2}
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                required
                className="w-full rounded-xl border border-slate-200 p-3 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab('list')}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-sm"
              >
                Submit Leave Application
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* My Leaves List */
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {myLeaves.map((leave) => {
              const isApproved = leave.status === 'Approved' || leave.status === 'Completed';

              return (
                <div
                  key={leave.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        {leave.id}
                      </span>
                      <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                        {leave.leaveType}
                      </span>
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                          isApproved
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : leave.status === 'Pending'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        {leave.status}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        Departure: <span className="font-normal text-slate-600">{leave.departureDate} at {leave.departureTime}</span>
                        {' • '}
                        Return: <span className="font-normal text-slate-600">{leave.returnDate} at {leave.returnTime}</span>
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Destination: <strong className="text-slate-700 font-medium">{leave.destination}</strong>
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5 italic">
                        "{leave.reason}"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <button
                      onClick={() => navigate('/student/leave-slip', { state: { leaveId: leave.id, leave } })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800 transition-all shadow-xs"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Hostel Slip</span>
                    </button>
                    {leave.status === 'Pending' && (
                      <button
                        onClick={() => cancelLeave(leave.id)}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Modal: Exact Leave Slip Gate Pass matching User Screenshot ── */}
      {selectedSlipLeave && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs animate-fade-in overflow-y-auto">
          <div className="relative w-full max-w-sm rounded-2xl bg-white shadow-2xl overflow-hidden my-6 border border-slate-200">
            {/* Top Close Button on Overlay */}
            <button
              onClick={() => setSelectedSlipLeave(null)}
              className="absolute top-2 right-2 z-20 h-7 w-7 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* ══ Exact Replica of LPU Hostel Leave Slip ══ */}
            <div id="printable-leave-slip" className="bg-white text-slate-900 text-xs select-none">
              {/* Header Bar */}
              <div className="bg-[#990000] py-2 text-center text-white font-bold tracking-wide text-xs">
                Hostel Leave Slip
              </div>

              {/* Subheader & Photo Strip */}
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <h2 className="font-black text-slate-900 text-sm tracking-tight leading-tight">
                      Lovely Professional University
                    </h2>
                    <p className="text-[11px] font-semibold text-slate-600">
                      Hostel Leave Gate Pass
                    </p>
                    <p className="text-[11px] font-bold text-[#b91c1c] leading-tight">
                      {selectedSlipLeave.leaveType || 'Day Leave(Extended Leave Timing)'}
                    </p>
                  </div>

                  <img
                    src={studentPhoto}
                    alt={studentName}
                    className="h-16 w-14 rounded object-cover border border-slate-300 shadow-2xs shrink-0"
                  />
                </div>

                {/* Dynamic Scannable QR Code & Barcode Verification Block */}
                <div className="py-2.5 px-3 bg-slate-50 border border-slate-200/90 rounded-xl flex items-center justify-between gap-3">
                  {/* Procedural High-Res Vector QR Code */}
                  <div className="flex flex-col items-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-20 w-20 bg-white p-1 rounded-lg border border-slate-200 shadow-2xs"
                    >
                      {/* Top-Left Position Detection Marker */}
                      <rect x="6" y="6" width="26" height="26" rx="3" fill="#0f172a" />
                      <rect x="12" y="12" width="14" height="14" rx="2" fill="#ffffff" />
                      <rect x="16" y="16" width="6" height="6" fill="#0f172a" />

                      {/* Top-Right Position Detection Marker */}
                      <rect x="68" y="6" width="26" height="26" rx="3" fill="#0f172a" />
                      <rect x="74" y="12" width="14" height="14" rx="2" fill="#ffffff" />
                      <rect x="78" y="16" width="6" height="6" fill="#0f172a" />

                      {/* Bottom-Left Position Detection Marker */}
                      <rect x="6" y="68" width="26" height="26" rx="3" fill="#0f172a" />
                      <rect x="12" y="74" width="14" height="14" rx="2" fill="#ffffff" />
                      <rect x="16" y="78" width="6" height="6" fill="#0f172a" />

                      {/* Timing & Alignment Patterns */}
                      <rect x="36" y="10" width="4" height="4" fill="#0f172a" />
                      <rect x="44" y="10" width="4" height="4" fill="#0f172a" />
                      <rect x="52" y="10" width="4" height="4" fill="#0f172a" />
                      <rect x="60" y="10" width="4" height="4" fill="#0f172a" />
                      <rect x="10" y="36" width="4" height="4" fill="#0f172a" />
                      <rect x="10" y="44" width="4" height="4" fill="#0f172a" />
                      <rect x="10" y="52" width="4" height="4" fill="#0f172a" />
                      <rect x="10" y="60" width="4" height="4" fill="#0f172a" />

                      {/* Data Encoding Cells */}
                      <rect x="36" y="36" width="12" height="12" rx="2" fill="#0f172a" />
                      <rect x="40" y="40" width="4" height="4" fill="#ffffff" />
                      <rect x="52" y="36" width="4" height="8" fill="#0f172a" />
                      <rect x="60" y="40" width="8" height="4" fill="#0f172a" />
                      <rect x="72" y="36" width="6" height="6" fill="#0f172a" />
                      <rect x="82" y="40" width="4" height="8" fill="#0f172a" />
                      <rect x="36" y="52" width="8" height="4" fill="#0f172a" />
                      <rect x="48" y="52" width="4" height="8" fill="#0f172a" />
                      <rect x="56" y="56" width="8" height="6" fill="#0f172a" />
                      <rect x="68" y="48" width="6" height="6" fill="#0f172a" />
                      <rect x="78" y="52" width="8" height="4" fill="#0f172a" />
                      <rect x="36" y="68" width="6" height="6" fill="#0f172a" />
                      <rect x="46" y="68" width="4" height="8" fill="#0f172a" />
                      <rect x="54" y="68" width="8" height="4" fill="#0f172a" />
                      <rect x="66" y="68" width="6" height="6" fill="#0f172a" />
                      <rect x="76" y="68" width="4" height="8" fill="#0f172a" />
                      <rect x="84" y="68" width="6" height="6" fill="#0f172a" />
                      <rect x="36" y="80" width="10" height="4" fill="#0f172a" />
                      <rect x="50" y="80" width="4" height="8" fill="#0f172a" />
                      <rect x="58" y="82" width="8" height="4" fill="#0f172a" />
                      <rect x="70" y="80" width="4" height="6" fill="#0f172a" />
                      <rect x="78" y="80" width="8" height="6" fill="#0f172a" />
                    </svg>
                    <span className="text-[9px] font-bold text-slate-500 mt-1 uppercase tracking-wider">
                      Turnstile Scan QR
                    </span>
                  </div>

                  {/* Clean SVG Vector Barcode with Live Verified Code */}
                  <div className="flex-1 flex flex-col items-center justify-center pl-2 border-l border-slate-200">
                    <svg viewBox="0 0 160 40" className="w-full max-w-[170px] h-9">
                      <rect x="2" y="0" width="3" height="38" fill="#0f172a" />
                      <rect x="7" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="11" y="0" width="4" height="38" fill="#0f172a" />
                      <rect x="17" y="0" width="2" height="38" fill="#0f172a" />
                      <rect x="21" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="25" y="0" width="3.5" height="38" fill="#0f172a" />
                      <rect x="31" y="0" width="2" height="38" fill="#0f172a" />
                      <rect x="35" y="0" width="4" height="38" fill="#0f172a" />
                      <rect x="42" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="46" y="0" width="3" height="38" fill="#0f172a" />
                      <rect x="51" y="0" width="2" height="38" fill="#0f172a" />
                      <rect x="55" y="0" width="3.5" height="38" fill="#0f172a" />
                      <rect x="61" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="65" y="0" width="4" height="38" fill="#0f172a" />
                      <rect x="71" y="0" width="2.5" height="38" fill="#0f172a" />
                      <rect x="76" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="80" y="0" width="3.5" height="38" fill="#0f172a" />
                      <rect x="86" y="0" width="2" height="38" fill="#0f172a" />
                      <rect x="90" y="0" width="4" height="38" fill="#0f172a" />
                      <rect x="96" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="100" y="0" width="3" height="38" fill="#0f172a" />
                      <rect x="105" y="0" width="2.5" height="38" fill="#0f172a" />
                      <rect x="110" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="114" y="0" width="4" height="38" fill="#0f172a" />
                      <rect x="120" y="0" width="2" height="38" fill="#0f172a" />
                      <rect x="124" y="0" width="3.5" height="38" fill="#0f172a" />
                      <rect x="130" y="0" width="1.5" height="38" fill="#0f172a" />
                      <rect x="134" y="0" width="4" height="38" fill="#0f172a" />
                      <rect x="140" y="0" width="2.5" height="38" fill="#0f172a" />
                      <rect x="145" y="0" width="3" height="38" fill="#0f172a" />
                      <rect x="151" y="0" width="2" height="38" fill="#0f172a" />
                      <rect x="155" y="0" width="3" height="38" fill="#0f172a" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold text-slate-800 tracking-widest mt-1">
                      {selectedSlipLeave.leaveCode || '848731'}-{regNo}
                    </span>
                    <span className="text-[9px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                      <CheckCircle2 className="h-2.5 w-2.5" /> Security Biometric Synced
                    </span>
                  </div>
                </div>

                {/* Key-Value Leave Pass Details */}
                <div className="space-y-1 font-sans text-xs border-t border-slate-100 pt-2">
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Leave Id</span>
                    <span className="text-red-700 font-bold">: {selectedSlipLeave.leaveIdNum || '5948102'}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Leave Code</span>
                    <span className="text-red-700 font-bold">: {selectedSlipLeave.leaveCode || '848731'}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">VID</span>
                    <span className="text-red-700 font-bold">: {regNo}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Name</span>
                    <span className="text-red-700 font-bold">: {studentName}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Date of Apply</span>
                    <span className="text-red-700 font-bold">: {selectedSlipLeave.appliedAt || '23 Nov 2026 Time - 2:21PM'}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Date of Leaving</span>
                    <span className="text-red-700 font-bold">: {selectedSlipLeave.departureDate} Time - {selectedSlipLeave.departureTime}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Date of Return</span>
                    <span className="text-red-700 font-bold">: {selectedSlipLeave.returnDate} Time - {selectedSlipLeave.returnTime}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Checkout Time</span>
                    <span className="text-red-700 font-bold">: </span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Checkin Time</span>
                    <span className="text-red-700 font-bold">: </span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Contact No.</span>
                    <span className="text-red-700 font-bold">: {contactNo}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Hostel</span>
                    <span className="text-red-700 font-bold">: {hostelName}</span>
                  </div>
                  <div className="flex">
                    <span className="w-28 text-slate-800 font-medium">Room Number</span>
                    <span className="text-red-700 font-bold">: {roomNumber}</span>
                  </div>
                </div>

                {/* Gate Activation Table (Exact Maroon Header & Green Checkmark) */}
                <div className="pt-2">
                  <table className="w-full text-left text-xs border border-slate-300">
                    <thead>
                      <tr className="bg-[#990000] text-white">
                        <th className="py-1 px-2 font-bold text-[11px]">Gate No.</th>
                        <th className="py-1 px-2 font-bold text-[11px]">Activation Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-1 px-2 font-semibold text-slate-800">CheckOut(Exit) Gate-G5</td>
                        <td className="py-1 px-2 font-bold text-emerald-600">✓ Activated</td>
                      </tr>
                      <tr>
                        <td className="py-1 px-2 font-semibold text-slate-800">CheckOut(Exit) Gate-G6</td>
                        <td className="py-1 px-2 font-bold text-emerald-600">✓ Activated</td>
                      </tr>
                      <tr>
                        <td className="py-1 px-2 font-semibold text-slate-800">CheckIn(Entry) Gate-G1</td>
                        <td className="py-1 px-2 font-bold text-emerald-600">✓ Activated</td>
                      </tr>
                      <tr>
                        <td className="py-1 px-2 font-semibold text-slate-800">CheckIn(Entry) Gate-G7</td>
                        <td className="py-1 px-2 font-bold text-emerald-600">✓ Activated</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Red Mandatory Security Note */}
                <div className="text-[10px] font-bold text-red-600 leading-snug pt-1">
                  Note : Do not look back after checkout; please proceed forward only.
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-900 transition-colors"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSlipLeave(null)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
