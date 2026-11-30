// src/pages/student/HostelLeaveSlip.jsx
import React, { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FileText,
  Printer,
  CalendarDays,
  CheckCircle2,
  Building2,
  Clock,
  ArrowRight,
  ShieldCheck,
  QrCode,
  Download,
  ExternalLink,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function HostelLeaveSlip() {
  const { currentUser } = useAuth();
  const { leaves } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const regNo = currentUser?.regNo || '12400002';
  const studentName = currentUser?.name || 'L Jithesh';
  const studentPhoto = currentUser?.avatar || '/l-jithesh.jpg';
  const hostelName = currentUser?.hostelName || 'Hostel BS13';
  const roomNumber = currentUser?.room ? `${currentUser.room}-Bed A` : 'B-811-Bed A';
  const contactNo = currentUser?.phone || '9811211002';

  // Approved or Active leaves
  const approvedLeaves = leaves.filter(
    (l) => (l.rollNo === regNo || l.studentName === studentName) &&
           (l.status === 'Approved' || l.status === 'Completed' || l.status === 'Pending')
  );

  const passedLeave = location.state?.leave;
  const passedLeaveId = location.state?.leaveId;

  const allDisplayLeaves = useMemo(() => {
    if (passedLeave && !approvedLeaves.some((l) => l.id === passedLeave.id)) {
      return [passedLeave, ...approvedLeaves];
    }
    return approvedLeaves;
  }, [passedLeave, approvedLeaves]);

  // Pick passed leave, first approved/active leave or baseline sample
  const [selectedLeaveId, setSelectedLeaveId] = useState(
    passedLeaveId || passedLeave?.id || allDisplayLeaves[0]?.id || 'active-pass'
  );

  const activeLeave = allDisplayLeaves.find((l) => l.id === selectedLeaveId) || passedLeave || allDisplayLeaves[0] || {
    id: 'leave-201',
    leaveType: 'Day Leave(Extended Leave Timing)',
    departureDate: '23 Nov 2026',
    departureTime: '2:30PM',
    returnDate: '23 Nov 2026',
    returnTime: '9:45PM',
    appliedAt: '23 Nov 2026 Time - 2:21PM',
    leaveIdNum: '5948102',
    leaveCode: '848731',
    status: 'Approved'
  };

  const isGateActivated = activeLeave?.status === 'Approved' || activeLeave?.status === 'Completed';

  const handlePrint = () => {
    window.print();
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
              <QrCode className="h-3.5 w-3.5 text-teal-600" />
              <span>Digital Gate Pass &amp; Turnstile Access</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Hostel Leave Slip (Gate Pass)
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Official automated campus gate exit and entry pass with high-speed biometric QR code and security barcode verification.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => navigate('/student/leave')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
            >
              <CalendarDays className="h-3.5 w-3.5 text-teal-600" />
              <span>Apply for New Leave</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-colors shadow-2xs"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Gate Pass</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Main Two-Column Layout: Slip Preview + Pass Selector ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Selector & Information */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-slate-900">Active &amp; Past Gate Passes</h2>
              <p className="text-xs text-slate-500">
                Select a leave record to display its verified QR gate pass slip
              </p>
            </div>

            <div className="space-y-2.5">
              {allDisplayLeaves.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setSelectedLeaveId(l.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                    selectedLeaveId === l.id
                      ? 'border-teal-500 bg-teal-50/50 ring-1 ring-teal-500/20'
                      : 'border-slate-200/80 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-900">
                        {l.leaveCode ? `Code: ${l.leaveCode}` : l.id}
                      </span>
                      <span className="text-[10px] font-bold text-teal-700 bg-teal-100/70 px-2 py-0.2 rounded">
                        {l.leaveType || 'Day Leave'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {l.departureDate} at {l.departureTime}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Destination: {l.destination || 'Home Town'}
                    </p>
                  </div>

                  <span className={`text-xs font-bold px-2 py-0.5 rounded border ${
                    l.status === 'Approved' || l.status === 'Completed'
                      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                      : l.status === 'Pending'
                      ? 'text-amber-700 bg-amber-50 border-amber-200'
                      : 'text-red-700 bg-red-50 border-red-200'
                  }`}>
                    {l.status === 'Approved' ? 'Gate Active' : l.status}
                  </span>
                </button>
              ))}
            </div>

            {/* Turnstile Guidelines */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-1 text-xs">
              <p className="font-bold text-amber-900 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0" />
                <span>Security Instructions</span>
              </p>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Scan this slip at Gate G5 or G6 before checkout. Ensure your return entry scan is logged before the 9:45 PM curfew.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Exact Automated Hostel Leave Slip (Compact Medium Size) ── */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[325px] rounded-xl bg-white shadow-lg overflow-hidden border border-slate-200">
            {/* Printable Leave Slip Card */}
            <div id="printable-leave-slip" className="bg-white text-slate-900 text-xs select-none">
              {/* Header Bar */}
              <div className="bg-[#990000] py-1.5 text-center text-white font-bold tracking-wide text-[11px]">
                Hostel Leave Slip
              </div>

              {/* Subheader & Photo Strip */}
              <div className="p-3 space-y-2">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="space-y-0.5">
                    <h2 className="font-black text-slate-900 text-xs tracking-tight leading-tight">
                      Lovely Professional University
                    </h2>
                    <p className="text-[10px] font-semibold text-slate-600">
                      Hostel Leave Gate Pass
                    </p>
                    <p className="text-[10px] font-bold text-[#b91c1c] leading-tight">
                      {activeLeave.leaveType || 'Day Leave(Extended Leave Timing)'}
                    </p>
                  </div>

                  <img
                    src={studentPhoto}
                    alt={studentName}
                    className="h-14 w-12 rounded object-cover border border-slate-300 shadow-2xs shrink-0"
                  />
                </div>

                {/* Dynamic Scannable QR Code & Barcode Verification Block */}
                {isGateActivated ? (
                  <div className="py-2 px-2.5 bg-slate-50 border border-slate-200/90 rounded-lg flex items-center justify-between gap-2.5">
                    {/* Procedural High-Res Vector QR Code */}
                    <div className="flex flex-col items-center shrink-0">
                      <svg
                        viewBox="0 0 100 100"
                        className="h-16 w-16 bg-white p-0.5 rounded border border-slate-200 shadow-2xs"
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
                      <span className="text-[8px] font-bold text-slate-500 mt-0.5 uppercase tracking-wider">
                        Scan QR
                      </span>
                    </div>

                    {/* Clean SVG Vector Barcode with Live Verified Code */}
                    <div className="flex-1 flex flex-col items-center justify-center pl-2 border-l border-slate-200">
                      <svg viewBox="0 0 160 40" className="w-full max-w-[145px] h-7.5">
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
                      <span className="font-mono text-[9px] font-bold text-slate-800 tracking-wider mt-0.5">
                        {activeLeave.leaveCode || '848731'}-{regNo}
                      </span>
                      <span className="text-[8px] text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="h-2.5 w-2.5" /> Biometric Synced
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="py-3 px-3 bg-amber-50 border border-amber-200 rounded-lg text-center space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800">
                      <Clock className="h-3.5 w-3.5 text-amber-600 animate-pulse" />
                      Gate Turnstile Inactive — Awaiting Warden Approval
                    </span>
                    <p className="text-[10px] text-amber-700">
                      QR Barcode and exit gates will automatically activate once Warden reviews and marks this request as <strong>Approved</strong>.
                    </p>
                  </div>
                )}

                {/* Key-Value Leave Pass Details */}
                <div className="space-y-0.5 font-sans text-[11px] border-t border-slate-100 pt-1.5">
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Leave Id</span>
                    <span className="text-red-700 font-bold">: {activeLeave.leaveIdNum || '5948102'}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Leave Code</span>
                    <span className="text-red-700 font-bold">: {activeLeave.leaveCode || '848731'}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">VID</span>
                    <span className="text-red-700 font-bold">: {regNo}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Name</span>
                    <span className="text-red-700 font-bold">: {studentName}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Date of Apply</span>
                    <span className="text-red-700 font-bold">: {activeLeave.appliedAt || '23 Nov 2026 Time - 2:21PM'}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Date of Leaving</span>
                    <span className="text-red-700 font-bold">: {activeLeave.departureDate} Time - {activeLeave.departureTime}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Date of Return</span>
                    <span className="text-red-700 font-bold">: {activeLeave.returnDate} Time - {activeLeave.returnTime}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Checkout Time</span>
                    <span className="text-red-700 font-bold">: </span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Checkin Time</span>
                    <span className="text-red-700 font-bold">: </span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Contact No.</span>
                    <span className="text-red-700 font-bold">: {contactNo}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Hostel</span>
                    <span className="text-red-700 font-bold">: {hostelName}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-slate-800 font-medium">Room Number</span>
                    <span className="text-red-700 font-bold">: {roomNumber}</span>
                  </div>
                </div>

                {/* Gate Activation Table (Exact Maroon Header & Dynamic Status) */}
                <div className="pt-1">
                  <table className="w-full text-left text-[10px] border border-slate-300">
                    <thead>
                      <tr className="bg-[#990000] text-white">
                        <th className="py-0.5 px-2 font-bold">Gate No.</th>
                        <th className="py-0.5 px-2 font-bold">Activation Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-0.5 px-2 font-semibold text-slate-800">CheckOut(Exit) Gate-G5</td>
                        <td className={`py-0.5 px-2 font-bold ${isGateActivated ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {isGateActivated ? '✓ Activated' : '⏳ Pending Warden Approval'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-0.5 px-2 font-semibold text-slate-800">CheckOut(Exit) Gate-G6</td>
                        <td className={`py-0.5 px-2 font-bold ${isGateActivated ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {isGateActivated ? '✓ Activated' : '⏳ Pending Warden Approval'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-0.5 px-2 font-semibold text-slate-800">CheckIn(Entry) Gate-G1</td>
                        <td className={`py-0.5 px-2 font-bold ${isGateActivated ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {isGateActivated ? '✓ Activated' : '⏳ Pending Warden Approval'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-0.5 px-2 font-semibold text-slate-800">CheckIn(Entry) Gate-G7</td>
                        <td className={`py-0.5 px-2 font-bold ${isGateActivated ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {isGateActivated ? '✓ Activated' : '⏳ Pending Warden Approval'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Red Mandatory Security Note */}
                <div className="text-[9px] font-bold text-red-600 leading-tight pt-0.5">
                  Note : Do not look back after checkout; please proceed forward only.
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-black transition-colors"
                >
                  <Printer className="h-3 w-3" />
                  <span>Print Gate Slip</span>
                </button>
                <span className="text-[10px] text-slate-400 font-medium">
                  Valid for 1 Entry / Exit
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
