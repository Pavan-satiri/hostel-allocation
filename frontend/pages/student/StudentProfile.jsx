// src/pages/student/StudentProfile.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Building,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  ShieldCheck,
  Edit2,
  Sparkles,
  Heart,
  BookOpen,
  Home,
  CheckCircle2,
  Users2,
  Award,
  FileText,
  Clock,
  ArrowRight,
  Key,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { detectPersonalityTendency } from '../../utils/compatibilityEngine';
import Modal from '../../components/Modal';

export default function StudentProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { getStudentAnswers, showToast, changeUserPassword } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const answers = getStudentAnswers(regNo);
  const personality = detectPersonalityTendency(answers) || 'Ambivert coder & quiet learner';

  // Password Change State
  const [passwordForm, setPasswordForm] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [showPwd, setShowPwd] = useState(false);
  const [pwdSubmitting, setPwdSubmitting] = useState(false);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!passwordForm.newPassword || passwordForm.newPassword.length < 6) {
      showToast('Password must be at least 6 characters long', 'error');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    setPwdSubmitting(true);
    const success = await changeUserPassword(regNo, passwordForm.newPassword, 'student');
    setPwdSubmitting(false);

    if (success) {
      setPasswordForm({ newPassword: '', confirmPassword: '' });
    }
  };

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || 'L Jithesh',
    phone: currentUser?.phone || '9811211002',
    email: currentUser?.email || 'jithesh.l@university.edu',
    emergencyContact: currentUser?.emergencyContact || '+91 98112 11000 (Father)',
    bloodGroup: currentUser?.bloodGroup || 'B+ Positive',
    hometown: currentUser?.hometown || 'Hyderabad, Telangana',
    dietaryPreference: currentUser?.dietaryPreference || 'Non-Vegetarian / High-Protein',
    bio: currentUser?.bio || '2nd year Computer Science undergraduate passionate about full-stack architectures, algorithms, and distributed systems. Enjoys late-night focused coding and quiet weekend study sessions.'
  });

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditModalOpen(false);
    showToast('Student profile information updated successfully!', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matches rest of website) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {currentUser?.hostelName || 'Hostel BS13'} • Resident Verification Profile
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            My Resident Profile
          </h1>
          <p className="text-xs text-slate-500">
            Personal identity credentials, hostel room tenancy, verified emergency parent contacts, and academic records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Edit2 className="h-3.5 w-3.5" />
            <span>Edit Profile</span>
          </button>
          <button
            onClick={() => navigate('/student/compatibility-profile')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            <span>Lifestyle Report</span>
          </button>
        </div>
      </div>

      {/* ── Profile Summary Card ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <img
              src={currentUser?.avatar || '/l-jithesh.jpg'}
              alt={currentUser?.name}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-cover border border-slate-200 shadow-2xs"
            />
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                  Active Hostel Resident
                </span>
                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800 border border-blue-200">
                  {currentUser?.department || 'Computer Science & Engineering'}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {currentUser?.name || 'L Jithesh'}
              </h2>
              <p className="text-xs text-slate-500">
                Reg No: <strong className="text-slate-800">{regNo}</strong> • Year 2 (Semester 4)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2 text-center">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Current CGPA</span>
              <span className="text-sm font-bold text-emerald-700">{currentUser?.cgpa || '8.84'} / 10.0</span>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2 text-center">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Hostel Room</span>
              <span className="text-sm font-bold text-slate-800">{currentUser?.room || 'B-811'}</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="rounded-xl bg-slate-50/70 p-3.5 border border-slate-100 text-xs text-slate-600 leading-relaxed space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Student Bio</span>
          <p>{formData.bio}</p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Contact & Personal Details */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <User className="h-4 w-4 text-teal-600" />
              <span>Contact &amp; Emergency Details</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Official Email:</span>
                <span className="font-semibold text-slate-800 truncate pl-2">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Primary Mobile:</span>
                <span className="font-semibold text-slate-800">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Emergency Parent Phone:</span>
                <span className="font-bold text-teal-700">{formData.emergencyContact}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Blood Group:</span>
                <span className="font-semibold text-slate-800">{formData.bloodGroup}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Hometown:</span>
                <span className="font-semibold text-slate-800">{formData.hometown}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Dietary Habit:</span>
                <span className="font-semibold text-slate-800">{formData.dietaryPreference}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Hostel Tenancy & Allocation */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Home className="h-4 w-4 text-teal-600" />
              <span>Hostel Tenancy &amp; Allocation</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Allocated Residence:</span>
                <span className="font-bold text-slate-900">{currentUser?.hostelName || 'Hostel BS13'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Block &amp; Floor:</span>
                <span className="font-semibold text-slate-800">{currentUser?.block || 'Block B'}, Floor {currentUser?.floor || 8}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Room Number:</span>
                <span className="font-bold text-teal-700">{currentUser?.room || 'B-811'} (Double AC)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Bed Allocation:</span>
                <span className="font-semibold text-slate-800">{currentUser?.bed || 'Bed 1 (Window Side)'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Disciplinary Standing:</span>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Clean Record (No Penalties)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Fee Clearance:</span>
                <span className="font-bold text-teal-700">Active (Autumn Paid / Spring Verified)</span>
              </div>
            </div>
          </div>

          {/* Card 3: Academic Record */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <GraduationCap className="h-4 w-4 text-teal-600" />
              <span>Academic Credentials</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Program:</span>
                <span className="font-semibold text-slate-800">B.Tech Computer Science</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Department:</span>
                <span className="font-semibold text-slate-800">{currentUser?.department || 'CSE'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Batch Tenure:</span>
                <span className="font-semibold text-slate-800">2024 – 2028</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Cumulative GPA:</span>
                <span className="font-bold text-emerald-700">{currentUser?.cgpa || '8.84'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Faculty Advisor:</span>
                <span className="font-semibold text-slate-800">Dr. M. S. Gill (CSE)</span>
              </div>
            </div>
          </div>

          {/* Card 4: Compatibility & Lifestyle Status */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Sparkles className="h-4 w-4 text-teal-600" />
              <span>Lifestyle &amp; Matching Profile</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">35-Q Assessment:</span>
                <span className="inline-flex items-center gap-1 font-bold text-teal-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                  Completed (35/35 Questions)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Personality Tendency:</span>
                <span className="font-bold text-slate-900">{personality}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Study Style:</span>
                <span className="font-semibold text-slate-800">Late night quiet coding (11 PM - 3 AM)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Sleep Schedule:</span>
                <span className="font-semibold text-slate-800">Night Owl (Sleeps 2:30 AM, Wakes 8:30 AM)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Cleanliness Standard:</span>
                <span className="font-semibold text-slate-800">High (Daily desk &amp; floor upkeep)</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Card 5: Security & Password Management ── */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
            <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
              <Key className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Security &amp; Account Password</h3>
              <p className="text-[11px] text-slate-500">
                You can change the temporary generated password to your own personal secure password at any time.
              </p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit} className="max-w-md space-y-3 text-xs">
            <div>
              <label className="block text-slate-700 font-bold mb-1">New Password *</label>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  placeholder="Enter new strong password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 pl-3 pr-9 py-2 text-slate-800 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Confirm New Password *</label>
              <input
                type={showPwd ? 'text' : 'password'}
                required
                placeholder="Re-type new password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>

            <button
              type="submit"
              disabled={pwdSubmitting}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 transition-all shadow-xs disabled:opacity-50"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>{pwdSubmitting ? 'Updating Password...' : 'Update Password'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* ── EDIT PROFILE MODAL ── */}
      {isEditModalOpen && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Update Resident Profile"
          subtitle={`Registration No: ${regNo} • Lovely Professional University`}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleEditSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mobile Number *</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Emergency Parent Contact *</label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Blood Group *</label>
                <input
                  type="text"
                  value={formData.bloodGroup}
                  onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Hometown / State *</label>
                <input
                  type="text"
                  value={formData.hometown}
                  onChange={(e) => setFormData({ ...formData, hometown: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Dietary Preference</label>
              <input
                type="text"
                value={formData.dietaryPreference}
                onChange={(e) => setFormData({ ...formData, dietaryPreference: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Student Bio</label>
              <textarea
                rows={3}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-2xs"
              >
                Save Profile
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
