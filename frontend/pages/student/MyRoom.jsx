// src/pages/student/MyRoom.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  Building2,
  Users2,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Sparkles,
  Bed,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  AlertCircle,
  Copy,
  ExternalLink,
  MessageSquare,
  ArrowLeftRight,
  Wind,
  Wifi,
  Zap,
  Info
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { DEMO_STUDENTS } from '../../data/students';

export default function MyRoom() {
  const { currentUser } = useAuth();
  const { showToast, getStudentAnswers, getComparisonReport } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const currentStudent = DEMO_STUDENTS.find((s) => s.regNo === regNo) || currentUser;

  // Active room data for current student (L Jithesh is in Hostel BS13, Block B, Floor 8, Room B-811)
  const roomNumber = currentStudent?.room || 'B-811';
  const hostelName = currentStudent?.hostelName || 'Hostel BS13';
  const block = currentStudent?.block || 'Block B';
  const floor = currentStudent?.floor || 8;
  const myBed = currentStudent?.bed || 'Bed 1 (Window Side)';

  // Find roommates sharing the exact same room
  const roommates = DEMO_STUDENTS.filter(
    (s) => s.room === roomNumber && s.hostelName === hostelName && s.regNo !== regNo
  );

  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showToast(`Copied ${fieldName} to clipboard!`, 'info');
    setTimeout(() => setCopiedField(null), 2000);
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
              <Home className="h-3.5 w-3.5 text-teal-600" />
              <span>Current Allocation &amp; Roommates</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                My Room &amp; Roommate Details
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                View your allocated hostel accommodation, verified room inventory, and direct contact details of your current roommates.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => navigate('/student/transfer')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-teal-600" />
              <span>Request Room Shift</span>
            </button>
            <button
              onClick={() => navigate('/student/complaints')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-colors shadow-2xs"
            >
              <span>Room Maintenance</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Room Overview & Specifications Card ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-extrabold text-base shadow-sm">
              {roomNumber}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">Room {roomNumber}</h2>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Allocated &amp; Active
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {hostelName} • {block}, Floor {floor} • Studio Apartment Air Conditioned
              </p>
            </div>
          </div>

          {/* Quick Bed Badge */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-xl">
            <Bed className="h-4 w-4 text-teal-600" />
            <div className="text-xs">
              <span className="text-slate-400 block text-[10px]">Your Allocated Bed</span>
              <strong className="text-slate-800">{myBed}</strong>
            </div>
          </div>
        </div>

        {/* Room Features Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center gap-2.5">
            <Wind className="h-4 w-4 text-teal-600 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">Climate Control</span>
              <strong className="text-slate-800">Air Conditioned</strong>
            </div>
          </div>

          <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center gap-2.5">
            <Users2 className="h-4 w-4 text-teal-600 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">Room Capacity</span>
              <strong className="text-slate-800">2 Seater (Double)</strong>
            </div>
          </div>

          <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center gap-2.5">
            <Wifi className="h-4 w-4 text-teal-600 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">Connectivity</span>
              <strong className="text-slate-800">Wi-Fi + LAN Port</strong>
            </div>
          </div>

          <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-teal-600 shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px]">Washroom</span>
              <strong className="text-slate-800">Attached Private</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ── Roommates Section (Detailed Profiles with Mobile No & Info) ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users2 className="h-5 w-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900">Current Roommate Details</h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {roommates.length} Roommate{roommates.length !== 1 ? 's' : ''} in Room {roomNumber}
          </span>
        </div>

        {roommates.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Users2 className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-800">No Other Roommates Assigned Yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You currently have this room to yourself or upcoming roommate allocations are pending confirmation by the warden.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {roommates.map((mate) => {
              // Calculate compatibility report with this roommate if available
              let compatibilityScore = 91;
              try {
                const report = getComparisonReport(regNo, mate.regNo);
                if (report?.overallScore) compatibilityScore = report.overallScore;
              } catch (e) {
                // fallback score
              }

              return (
                <div
                  key={mate.regNo}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-sm transition-all space-y-5"
                >
                  {/* Top Profile Strip */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={mate.avatar}
                        alt={mate.name}
                        className="h-16 w-16 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900">{mate.name}</h3>
                          <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                            {mate.bed || 'Bed 2'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-semibold mt-0.5">
                          Reg No: <span className="text-slate-800 font-bold">{mate.regNo}</span>
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {mate.department} • {mate.year}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
                        {compatibilityScore}% Match
                      </span>
                      <span className="text-[10px] text-slate-400 mt-1">Lifestyle Match</span>
                    </div>
                  </div>

                  {/* Contact & Personal Information List */}
                  <div className="space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs">
                    {/* Mobile Number */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Phone className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                        <span className="text-[11px] font-medium">Mobile No:</span>
                        <strong className="text-slate-900">{mate.phone}</strong>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleCopy(mate.phone, `${mate.name}'s phone`)}
                          className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors"
                          title="Copy phone"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <a
                          href={`tel:${mate.phone.replace(/[^0-9+]/g, '')}`}
                          className="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[11px] font-bold hover:bg-teal-700 transition-colors"
                        >
                          Call
                        </a>
                      </div>
                    </div>

                    {/* Institutional Email */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-slate-600 truncate">
                        <Mail className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                        <span className="text-[11px] font-medium">Email:</span>
                        <span className="text-slate-900 font-medium truncate">{mate.email}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(mate.email, `${mate.name}'s email`)}
                        className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors shrink-0"
                        title="Copy email"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Home Town & Distance */}
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                      <span className="text-[11px] font-medium">Hometown:</span>
                      <span className="text-slate-900 font-medium">
                        {mate.homeTown} ({mate.distanceKm} km away)
                      </span>
                    </div>

                    {/* Academic Merit */}
                    <div className="flex items-center gap-2 text-slate-600">
                      <GraduationCap className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                      <span className="text-[11px] font-medium">Academic CGPA:</span>
                      <span className="text-slate-900 font-bold">{mate.cgpa}</span>
                    </div>
                  </div>

                  {/* Personality & Living Habits Badge */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <Sparkles className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                      <span className="text-[11px] italic text-slate-500">{mate.personalityType}</span>
                    </div>

                    <button
                      onClick={() => navigate('/student/compare-roommates')}
                      className="text-xs font-bold text-teal-700 hover:text-teal-800 transition-colors"
                    >
                      Compare Habits ↗
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
