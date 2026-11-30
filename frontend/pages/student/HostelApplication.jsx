// src/pages/student/HostelApplication.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FileText,
  Building2,
  Bed,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  User,
  Phone,
  Mail,
  GraduationCap,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Check,
  AlertCircle,
  FileCheck,
  Calendar,
  Layers
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function HostelApplication() {
  const { currentUser } = useAuth();
  const { applications, submitApplication, showToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Pre-fill parameters if navigated from Room Availability
  const passedState = location.state || {};

  const regNo = currentUser?.regNo || '12400002';
  const existingApp = applications.find(
    (a) => a.rollNo === regNo || a.studentId === currentUser?.id
  );

  const [activeTab, setActiveTab] = useState(existingApp ? 'status' : 'apply');

  // Form states
  const [formData, setFormData] = useState({
    // Applicant Info
    studentName: currentUser?.name || 'L Jithesh',
    rollNo: regNo,
    gender: currentUser?.gender || 'Male',
    department: currentUser?.department || 'Computer Science & Engineering',
    year: currentUser?.year || '2nd Year',
    cgpa: currentUser?.cgpa || 8.84,
    phone: currentUser?.phone || '+91 98765 43210',
    email: currentUser?.email || 'ljithesh@lpu.in',
    homeTown: currentUser?.homeTown || 'Visakhapatnam, Andhra Pradesh',
    distanceFromHomeKm: currentUser?.distanceKm || 650,

    // Guardian Info
    guardianName: 'R. K. Sharma',
    guardianPhone: '+91 98765 01234',
    guardianRelation: 'Father',

    // Hostel & Room Choices
    preferredHostelId: passedState.hostelId || 'hostel-1',
    preferredHostelName: passedState.hostelName || 'Hostel BS13',
    preferredBlock: passedState.block || 'Block B',
    preferredFloor: passedState.floor || 8,
    preferredRoomType: passedState.roomType || 'Studio Apartment Air Conditioned',
    sharingPreference: passedState.seater ? `${passedState.seater} Seater` : '2 Seater',
    allocatedRoom: passedState.roomNumber || null,
    selectedSeatId: passedState.seatId || null,
    acPreference: 'AC Room Required',

    // Medical & Special needs
    pwdOrSpecialNeed: false,
    specialRemarks: '',
    foodPreference: 'Vegetarian',
    emergencyContact: '+91 98765 01234'
  });

  const [formStep, setFormStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [submittedAppId, setSubmittedAppId] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNextStep = (e) => {
    if (e) e.preventDefault();
    if (formStep < 3) setFormStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    if (formStep > 1) setFormStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const created = submitApplication(formData);
      setIsSubmitting(false);
      setSubmittedAppId(created.id);
      setSubmissionSuccess(true);
      setActiveTab('status');
      showToast('Application submitted successfully!', 'success');
    }, 600);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in py-2">
      {/* ── Top Header Banner ── */}
      <div className="relative overflow-hidden rounded-2xl border border-teal-200/90 bg-gradient-to-r from-teal-50/70 via-white to-emerald-50/70 p-5 sm:p-6 shadow-sm">
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-teal-400/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-100/80 px-2.5 py-0.5 text-xs font-semibold text-teal-800 border border-teal-200/80">
              <FileText className="h-3.5 w-3.5 text-teal-600" />
              <span>Official University Portal</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Hostel Accommodation Application
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              Apply for campus hostel accommodation, select room preferences verified via Room Availability, or track your verification status.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveTab('apply')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'apply'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              New Application
            </button>
            <button
              onClick={() => setActiveTab('status')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'status'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              View Status {existingApp && '• 1'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Active View ── */}
      {activeTab === 'status' ? (
        <ApplicationStatusView
          existingApp={existingApp}
          submittedAppId={submittedAppId}
          onApplyNew={() => {
            setSubmissionSuccess(false);
            setActiveTab('apply');
          }}
        />
      ) : (
        <ApplicationFormView
          formData={formData}
          onChange={handleInputChange}
          formStep={formStep}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          passedState={passedState}
        />
      )}
    </div>
  );
}

// ── Application Form View (Step-by-step Application) ──
function ApplicationFormView({
  formData,
  onChange,
  formStep,
  onNext,
  onPrev,
  onSubmit,
  isSubmitting,
  passedState
}) {
  const navigate = useNavigate();

  const STEPS = [
    { num: 1, title: 'Personal Details', desc: 'Academic & Contact info' },
    { num: 2, title: 'Hostel & Room Choice', desc: 'Pre-filled or selected' },
    { num: 3, title: 'Guardian & Declarations', desc: 'Emergency contact & review' }
  ];

  return (
    <div className="space-y-5">
      {/* Progress Stepper Bar */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-3 shadow-2xs">
        <div className="grid grid-cols-3 gap-2">
          {STEPS.map((s) => {
            const isPassed = formStep > s.num;
            const isCurrent = formStep === s.num;
            return (
              <div
                key={s.num}
                className={`flex items-center gap-2.5 p-2 rounded-lg transition-all ${
                  isCurrent
                    ? 'bg-teal-50/70 border border-teal-300'
                    : isPassed
                    ? 'bg-slate-50 border border-slate-200'
                    : 'opacity-60'
                }`}
              >
                <div
                  className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isCurrent
                      ? 'bg-teal-600 text-white'
                      : isPassed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isPassed ? <Check className="h-3.5 w-3.5" /> : s.num}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{s.title}</p>
                  <p className="text-[10px] text-slate-500 truncate hidden sm:block">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={formStep === 3 ? onSubmit : onNext}>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-6">
          {/* STEP 1: Personal & Academic Info */}
          {formStep === 1 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Step 1: Student Information</h2>
                  <p className="text-xs text-slate-500">Verified institutional registration record</p>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200">
                  Page 1 of 3
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Student Name</label>
                  <input
                    type="text"
                    value={formData.studentName}
                    onChange={(e) => onChange('studentName', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Registration / Roll No</label>
                  <input
                    type="text"
                    value={formData.rollNo}
                    disabled
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => onChange('gender', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Department / Branch</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => onChange('department', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Academic Year</label>
                  <select
                    value={formData.year}
                    onChange={(e) => onChange('year', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cumulative CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.cgpa}
                    onChange={(e) => onChange('cgpa', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Student Mobile Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => onChange('phone', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Institutional Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => onChange('email', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Distance from Home (km)</label>
                  <input
                    type="number"
                    value={formData.distanceFromHomeKm}
                    onChange={(e) => onChange('distanceFromHomeKm', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Permanent Residential Address</label>
                <input
                  type="text"
                  value={formData.homeTown}
                  onChange={(e) => onChange('homeTown', e.target.value)}
                  placeholder="Street, City, State, PIN"
                  required
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Hostel & Room Preferences (Connected to Room Availability) */}
          {formStep === 2 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Step 2: Room & Accommodation Choice</h2>
                  <p className="text-xs text-slate-500">Pick preferences or connect directly with live room availability</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/student/rooms')}
                  className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-lg border border-teal-200 hover:bg-teal-100 transition-colors"
                >
                  Browse Room Availability ↗
                </button>
              </div>

              {/* Verified Room Availability Selection Badge */}
              {passedState.roomNumber && (
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-sm">
                      <Bed className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-teal-900">
                        Selected via Live Room Grid: {passedState.roomNumber} ({passedState.hostelName})
                      </p>
                      <p className="text-[11px] text-teal-700">
                        Seat: <span className="font-semibold">{passedState.seatId}</span> • {passedState.seater} Seater ({passedState.roomType})
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-teal-800 bg-teal-200/80 px-2 py-0.5 rounded">
                    Pre-selected
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Hostel</label>
                  <select
                    value={formData.preferredHostelName}
                    onChange={(e) => onChange('preferredHostelName', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Hostel BS13">Hostel BS13 (Boys)</option>
                    <option value="Apartment 41">Apartment 41 (Boys Executive)</option>
                    <option value="Hostel GS08">Hostel GS08 (Girls)</option>
                    <option value="Nilgiri Hall of Residence">Nilgiri Hall of Residence</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Block / Wing</label>
                  <select
                    value={formData.preferredBlock}
                    onChange={(e) => onChange('preferredBlock', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Block A">Block A</option>
                    <option value="Block B">Block B</option>
                    <option value="Block C">Block C</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Floor</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={formData.preferredFloor}
                    onChange={(e) => onChange('preferredFloor', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Room Classification Tier</label>
                  <select
                    value={formData.preferredRoomType}
                    onChange={(e) => onChange('preferredRoomType', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Studio Apartment Air Conditioned">Studio Apartment Air Conditioned</option>
                    <option value="Standard Air Conditioned">Standard Air Conditioned</option>
                    <option value="Standard Air Cooled">Standard Air Cooled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Seater Occupancy</label>
                  <select
                    value={formData.sharingPreference}
                    onChange={(e) => onChange('sharingPreference', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="1 Seater (Single)">1 Seater (Single)</option>
                    <option value="2 Seater">2 Seater (Double)</option>
                    <option value="3 Seater">3 Seater (Triple)</option>
                    <option value="4 Seater">4 Seater (Quad)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Air Conditioning (AC)</label>
                  <select
                    value={formData.acPreference}
                    onChange={(e) => onChange('acPreference', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="AC Room Required">AC Room Required</option>
                    <option value="Air Cooled (Non-AC)">Air Cooled (Non-AC)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.pwdOrSpecialNeed}
                    onChange={(e) => onChange('pwdOrSpecialNeed', e.target.checked)}
                    className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 h-4 w-4"
                  />
                  <span className="text-xs font-medium text-slate-700">
                    Applicant requires ground-floor placement or special physical accessibility support (PWD priority)
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* STEP 3: Guardian Details & Declaration */}
          {formStep === 3 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Step 3: Guardian Details &amp; Submission</h2>
                  <p className="text-xs text-slate-500">Provide emergency contact and confirm agreement</p>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200">
                  Page 3 of 3
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Guardian / Parent Name</label>
                  <input
                    type="text"
                    value={formData.guardianName}
                    onChange={(e) => onChange('guardianName', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Relationship</label>
                  <input
                    type="text"
                    value={formData.guardianRelation}
                    onChange={(e) => onChange('guardianRelation', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Guardian Phone Number</label>
                  <input
                    type="tel"
                    value={formData.guardianPhone}
                    onChange={(e) => onChange('guardianPhone', e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Summary Box */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                  Application Summary Preview
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Applicant:</span>
                    <strong className="text-slate-800">{formData.studentName}</strong> ({formData.rollNo})
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Preferred Hostel:</span>
                    <strong className="text-slate-800">{formData.preferredHostelName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Room Type:</span>
                    <strong className="text-slate-800">{formData.preferredRoomType}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Sharing:</span>
                    <strong className="text-slate-800">{formData.sharingPreference}</strong>
                  </div>
                </div>
              </div>

              {/* Declaration Check */}
              <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3.5 space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500 h-4 w-4 shrink-0"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    I hereby declare that all details provided in this application are accurate. I agree to abide by Lovely Professional University hostel rules, code of conduct, and disciplinary policies.
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Form Actions Footer */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            {formStep > 1 ? (
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {formStep < 3 ? (
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-xs"
              >
                <span>Continue</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-sm active:scale-98 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Submitting Application...</span>
                ) : (
                  <>
                    <FileCheck className="h-4 w-4" />
                    <span>Submit Hostel Application</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

// ── Application Status View (Official Verified Receipt) ──
function ApplicationStatusView({ existingApp, submittedAppId, onApplyNew }) {
  const navigate = useNavigate();

  if (!existingApp && !submittedAppId) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-4">
        <div className="h-12 w-12 rounded-full bg-slate-100 text-slate-500 mx-auto flex items-center justify-center">
          <FileText className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-900">No Application Found</h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            You have not submitted a hostel application yet. Select your room preferences to get started.
          </p>
        </div>
        <button
          onClick={onApplyNew}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all"
        >
          <span>Start Application Now</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  const app = existingApp || {
    id: submittedAppId || 'app-101',
    submissionDate: new Date().toISOString().split('T')[0],
    status: 'Submitted',
    priorityScore: 85.0,
    preferredHostelName: 'Hostel BS13',
    preferredBlock: 'Block B',
    preferredRoomType: 'Studio Apartment Air Conditioned',
    sharingPreference: '2 Seater',
    allocatedRoom: 'B-811',
    wardenRemarks: 'Application received and placed in verification queue.'
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-6">
      {/* Official Status Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
              {app.id}
            </span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {app.status}
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">Hostel Allocation Form Receipt</h2>
          <p className="text-xs text-slate-500">
            Submitted on {app.submissionDate} • LPU Accommodation Cell
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/student/rooms')}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            Check Live Availability
          </button>
          <button
            onClick={onApplyNew}
            className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-colors shadow-2xs"
          >
            Submit Another Form
          </button>
        </div>
      </div>

      {/* Grid of Formal Application Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 space-y-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Applicant</p>
          <p className="text-sm font-bold text-slate-900">{app.studentName || 'L Jithesh'}</p>
          <p className="text-xs text-slate-500">Reg: {app.rollNo || '12400002'}</p>
          <p className="text-xs text-slate-500">{app.department || 'Computer Science & Engineering'}</p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 space-y-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Hostel &amp; Choice</p>
          <p className="text-sm font-bold text-slate-900">{app.preferredHostelName}</p>
          <p className="text-xs text-slate-500">{app.preferredRoomType}</p>
          <p className="text-xs text-slate-500">{app.sharingPreference} • {app.preferredBlock || 'Block B'}</p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 space-y-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Verification State</p>
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            <span>Eligible for Allocation</span>
          </div>
          <p className="text-xs text-slate-500">CGPA: {app.cgpa || 8.84} • Distance: {app.distanceFromHomeKm || 650} km</p>
          <p className="text-[11px] text-slate-400">Score: {app.priorityScore || 85.0}/100</p>
        </div>
      </div>

      {/* Warden & Approval Remarks */}
      <div className="rounded-xl border border-teal-200/80 bg-teal-50/40 p-4 space-y-1.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-700" />
          <h3 className="text-xs font-bold text-teal-900">Official Warden Desk Note</h3>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">
          {app.wardenRemarks || 'Your application is verified and placed in the current allocation cycle based on distance and merit ranking.'}
        </p>
      </div>
    </div>
  );
}
