// src/pages/student/MutualRoomShifting.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  Home,
  Users2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  AlertCircle,
  Check,
  X,
  FileText,
  Printer,
  ChevronRight,
  Sparkles,
  Info,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { DEMO_STUDENTS } from '../../data/students';

export default function MutualRoomShifting() {
  const { currentUser } = useAuth();
  const { roomTransfers, submitRoomTransfer, respondToTransfer, cancelRoomTransfer, showToast } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const currentStudent = DEMO_STUDENTS.find((s) => s.regNo === regNo) || currentUser;

  const currentHostel = currentStudent?.hostelName || 'Hostel BS13';
  const currentRoom = currentStudent?.room || 'B-811';
  const currentBed = currentStudent?.bed || 'Bed 1';

  // Eligible peers for room swapping (same gender)
  const eligiblePeers = DEMO_STUDENTS.filter(
    (s) => s.regNo !== regNo && s.gender === currentStudent?.gender
  );

  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'apply'

  // Selected Swap Partner
  const [selectedPartnerReg, setSelectedPartnerReg] = useState(
    eligiblePeers[0]?.regNo || '12400004'
  );

  const selectedPartner = eligiblePeers.find((s) => s.regNo === selectedPartnerReg) || eligiblePeers[0];

  const [formData, setFormData] = useState({
    reasonCategory: 'Academic proximity & collaborative study partner',
    customReason: 'Both students have common course schedule and mutually agreed to swap rooms for laboratory project convenience.'
  });

  // Filter transfers involving current student
  const myTransfers = roomTransfers.filter(
    (t) =>
      t.initiatorRollNo === regNo ||
      t.initiatorStudentId === currentUser?.id ||
      t.partnerRollNo === regNo ||
      t.partnerStudentId === currentUser?.id
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedPartner) {
      showToast('Please select a swap partner.', 'warning');
      return;
    }

    submitRoomTransfer({
      initiatorStudentId: currentUser?.id || 'std-12400002',
      initiatorName: currentStudent?.name || 'L Jithesh',
      initiatorRollNo: regNo,
      initiatorCurrentRoom: currentRoom,
      initiatorCurrentHostel: currentHostel,
      partnerStudentId: selectedPartner.id,
      partnerName: selectedPartner.name,
      partnerRollNo: selectedPartner.regNo,
      partnerCurrentRoom: selectedPartner.room || 'B-102',
      partnerCurrentHostel: selectedPartner.hostelName || currentHostel,
      reason: `${formData.reasonCategory}: ${formData.customReason}`
    });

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
              <ArrowLeftRight className="h-3.5 w-3.5 text-teal-600" />
              <span>Peer-to-Peer Room Shifting</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Mutual Room Shifting (Room Swap)
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Coordinate and request mutual room shifting with other residents. Automated policy checks verify eligibility before warden committee approval.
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
              + Request Room Swap
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === 'list'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              My Swap Requests ({myTransfers.length})
            </button>
          </div>
        </div>
      </div>

      {/* ── Active View ── */}
      {activeTab === 'apply' ? (
        /* ── Request Room Swap Form ── */
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Visual Two-Way Exchange Overview Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Step 1: Exchange Parties Overview</h2>
                <p className="text-xs text-slate-500">
                  Select your swap partner to configure mutual room transfer
                </p>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-teal-50 text-teal-700 border border-teal-200">
                Mutual Agreement
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
              {/* Left Box: You (Initiator) */}
              <div className="md:col-span-5 rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-200/70 px-2 py-0.5 rounded">
                    You (Initiator)
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Vacating</span>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <img
                    src={currentStudent?.avatar || '/l-jithesh.jpg'}
                    alt={currentStudent?.name}
                    className="h-12 w-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{currentStudent?.name || 'L Jithesh'}</h3>
                    <p className="text-xs text-slate-600 font-semibold">
                      Reg No: {regNo}
                    </p>
                    <p className="text-xs text-teal-800 font-bold mt-0.5">
                      Room {currentRoom} ({currentHostel})
                    </p>
                  </div>
                </div>
              </div>

              {/* Center Swap Icon */}
              <div className="md:col-span-1 flex justify-center">
                <div className="h-10 w-10 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-sm">
                  <ArrowLeftRight className="h-5 w-5" />
                </div>
              </div>

              {/* Right Box: Selected Swap Partner */}
              <div className="md:col-span-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-slate-200/80 px-2 py-0.5 rounded">
                    Swap Partner (Recipient)
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Vacating</span>
                </div>
                {selectedPartner ? (
                  <div className="flex items-center gap-3 pt-1">
                    <img
                      src={selectedPartner.avatar}
                      alt={selectedPartner.name}
                      className="h-12 w-12 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{selectedPartner.name}</h3>
                      <p className="text-xs text-slate-600 font-semibold">
                        Reg No: {selectedPartner.regNo}
                      </p>
                      <p className="text-xs text-slate-800 font-bold mt-0.5">
                        Room {selectedPartner.room || 'B-102'} ({selectedPartner.hostelName || currentHostel})
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-3">Select a partner below</p>
                )}
              </div>
            </div>
          </div>

          {/* Select Swap Partner List & Reason Form */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">Step 2: Choose Eligible Swap Partner</h2>
              <p className="text-xs text-slate-500">
                Only verified students within compatible hostel blocks are eligible for room swaps
              </p>
            </div>

            {/* Peer Selection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {eligiblePeers.map((peer) => {
                const isSelected = selectedPartnerReg === peer.regNo;
                return (
                  <div
                    key={peer.regNo}
                    onClick={() => setSelectedPartnerReg(peer.regNo)}
                    className={`cursor-pointer rounded-xl p-3.5 border transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/60 ring-1 ring-teal-500/20'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={peer.avatar}
                        alt={peer.name}
                        className="h-10 w-10 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{peer.name}</p>
                        <p className="text-[11px] text-slate-500">
                          Room <strong className="text-slate-800">{peer.room || 'B-102'}</strong> • {peer.department}
                        </p>
                        <p className="text-[10px] text-teal-700 font-medium">{peer.hostelName}</p>
                      </div>
                    </div>

                    <div
                      className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reason Inputs */}
            <div className="pt-2 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Primary Swap Reason Category
                </label>
                <select
                  value={formData.reasonCategory}
                  onChange={(e) => setFormData({ ...formData, reasonCategory: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                >
                  <option value="Academic proximity & collaborative study partner">
                    Academic proximity &amp; collaborative study partner
                  </option>
                  <option value="Quiet study floor & sleep routine alignment">
                    Quiet study floor &amp; sleep routine alignment
                  </option>
                  <option value="Ground floor / special accessibility requirement">
                    Ground floor / special accessibility requirement
                  </option>
                  <option value="Mutual comfort and common timetable alignment">
                    Mutual comfort and common timetable alignment
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Detailed Explanation for Warden Committee
                </label>
                <textarea
                  rows={2}
                  value={formData.customReason}
                  onChange={(e) => setFormData({ ...formData, customReason: e.target.value })}
                  required
                  placeholder="Describe why you and your partner agree to exchange rooms..."
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Policy Pre-Validation Checks Box */}
            <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-700" />
                <h4 className="text-xs font-bold text-teal-900">Automated Policy Verification Pre-Checks</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Same Hostel Gender Policy: <strong>Passed</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Room Rent Fee Parity: <strong>Passed (Zero Discrepancy)</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Minimum Residency Tenure: <strong>Passed (1+ Semester)</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Disciplinary Record: <strong>Clear / No Violations</strong></span>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab('list')}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-sm active:scale-98"
              >
                Submit Mutual Swap Request
              </button>
            </div>
          </div>
        </form>
      ) : (
        /* ── My Swap Requests List & Pipeline Tracking ── */
        <div className="space-y-4">
          {myTransfers.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-4">
              <div className="h-12 w-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                <ArrowLeftRight className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">No Room Swap Requests Yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  You have not submitted or received any mutual room shifting requests. Coordinate with a peer to swap rooms.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('apply')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-xs"
              >
                <span>Initiate Room Swap</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {myTransfers.map((trf) => {
                const isInitiator = trf.initiatorRollNo === regNo || trf.initiatorName === currentStudent?.name;
                const partnerName = isInitiator ? trf.partnerName : trf.initiatorName;
                const partnerRoom = isInitiator ? trf.partnerCurrentRoom : trf.initiatorCurrentRoom;
                const isApproved = trf.wardenApprovalStatus === 'Approved';
                const isConsentAccepted = trf.mutualConsentStatus === 'Accepted';

                return (
                  <div
                    key={trf.id}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all space-y-5"
                  >
                    {/* Header Strip */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                            {trf.id}
                          </span>
                          <span
                            className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                              isApproved
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : trf.wardenApprovalStatus === 'Pending'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-red-50 text-red-700 border-red-200'
                            }`}
                          >
                            Warden: {trf.wardenApprovalStatus}
                          </span>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                              isConsentAccepted
                                ? 'bg-teal-50 text-teal-800 border-teal-200'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            Partner Consent: {trf.mutualConsentStatus}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Applied Date: {trf.appliedDate} • {isInitiator ? 'You initiated this swap' : 'Received swap invitation'}
                        </p>
                      </div>

                      {/* Top Action */}
                      {isInitiator && trf.wardenApprovalStatus === 'Pending' && (
                        <button
                          onClick={() => cancelRoomTransfer(trf.id)}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          Cancel Swap
                        </button>
                      )}
                    </div>

                    {/* Room Swap Visual Cards */}
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center text-xs">
                        {/* Party A */}
                        <div className="md:col-span-5 bg-white p-3 rounded-lg border border-slate-200">
                          <span className="text-[10px] font-bold text-slate-400 uppercase block">Resident A</span>
                          <strong className="text-slate-900 text-sm block mt-0.5">{trf.initiatorName}</strong>
                          <span className="text-slate-500 block">Room: <strong className="text-slate-800">{trf.initiatorCurrentRoom}</strong> ({trf.initiatorCurrentHostel})</span>
                        </div>

                        {/* Arrow */}
                        <div className="md:col-span-1 flex justify-center text-teal-600">
                          <ArrowLeftRight className="h-5 w-5" />
                        </div>

                        {/* Party B */}
                        <div className="md:col-span-5 bg-white p-3 rounded-lg border border-slate-200">
                          <span className="text-[10px] font-bold text-slate-400 uppercase block">Resident B (Swap Target)</span>
                          <strong className="text-slate-900 text-sm block mt-0.5">{trf.partnerName}</strong>
                          <span className="text-slate-500 block">Room: <strong className="text-slate-800">{trf.partnerCurrentRoom}</strong> ({trf.partnerCurrentHostel})</span>
                        </div>
                      </div>
                    </div>

                    {/* 4-Stage Verification Pipeline Timeline */}
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        Approval &amp; Shifting Progress
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                        <div className="p-2.5 rounded-lg border border-emerald-200 bg-emerald-50/60 flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          <div>
                            <p className="font-bold text-emerald-900 text-[11px]">1. Submitted</p>
                            <p className="text-[10px] text-emerald-700">Verified</p>
                          </div>
                        </div>

                        <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                          isConsentAccepted
                            ? 'border-emerald-200 bg-emerald-50/60'
                            : 'border-amber-200 bg-amber-50/60'
                        }`}>
                          {isConsentAccepted ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Clock className="h-4 w-4 text-amber-600 shrink-0" />
                          )}
                          <div>
                            <p className="font-bold text-slate-900 text-[11px]">2. Peer Consent</p>
                            <p className="text-[10px] text-slate-500">{trf.mutualConsentStatus}</p>
                          </div>
                        </div>

                        <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                          isApproved
                            ? 'border-emerald-200 bg-emerald-50/60'
                            : 'border-slate-200 bg-slate-50'
                        }`}>
                          {isApproved ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Clock className="h-4 w-4 text-slate-400 shrink-0" />
                          )}
                          <div>
                            <p className="font-bold text-slate-900 text-[11px]">3. Warden Review</p>
                            <p className="text-[10px] text-slate-500">{trf.wardenApprovalStatus}</p>
                          </div>
                        </div>

                        <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                          isApproved
                            ? 'border-emerald-200 bg-emerald-50/60'
                            : 'border-slate-200 bg-slate-50 opacity-60'
                        }`}>
                          <Building2 className={`h-4 w-4 ${isApproved ? 'text-emerald-600' : 'text-slate-400'} shrink-0`} />
                          <div>
                            <p className="font-bold text-slate-900 text-[11px]">4. Key Handover</p>
                            <p className="text-[10px] text-slate-500">{isApproved ? 'Ready' : 'Pending'}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Swap Reason & Warden Remarks */}
                    <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                      <p>
                        <strong>Swap Stated Purpose:</strong> {trf.reason}
                      </p>
                      <p className="text-teal-800 font-medium">
                        <strong>Warden Desk Note:</strong> {trf.wardenRemarks || 'Scheduled for review upon mutual confirmation.'}
                      </p>
                    </div>

                    {/* Response Actions if Current Student is Recipient */}
                    {!isInitiator && trf.mutualConsentStatus === 'Pending' && (
                      <div className="p-3 rounded-xl border border-amber-200 bg-amber-50 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-amber-900">
                          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                          <span>Do you agree to mutually swap your room with <strong>{trf.initiatorName}</strong>?</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => respondToTransfer(trf.id, 'Declined')}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Decline
                          </button>
                          <button
                            onClick={() => respondToTransfer(trf.id, 'Accepted')}
                            className="px-3.5 py-1.5 rounded-lg bg-teal-600 text-xs font-bold text-white hover:bg-teal-700"
                          >
                            Accept Mutual Swap
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Mutual Shifting Rules & Guidelines ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-teal-600" />
          <h3 className="text-sm font-bold text-slate-900">Hostel Mutual Shifting Policies</h3>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-600">
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
            <span>Both residents must submit mutual digital consent on the portal.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
            <span>Room shifting is strictly restricted to matching gender residences.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
            <span>Any room inventory inspection and key handover is verified by the warden.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
            <span>Fee discrepancies between air-cooled and AC tiers are adjusted in finance ledger.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
