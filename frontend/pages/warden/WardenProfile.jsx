// src/pages/warden/WardenProfile.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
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
  Edit2,
  Users,
  CheckCircle2,
  HeartHandshake,
  ShieldAlert,
  ArrowRight,
  Key,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { wardens, updateWardenProfile, showToast, changeUserPassword } = useApp();
  const navigate = useNavigate();

  // Active warden record
  const currentWarden = wardens.find((w) => w.id === currentUser?.id || w.email === currentUser?.email) || currentUser || wardens[0];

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
    const success = await changeUserPassword(currentWarden.id, passwordForm.newPassword, 'warden');
    setPwdSubmitting(false);

    if (success) {
      setPasswordForm({ newPassword: '', confirmPassword: '' });
    }
  };

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: currentWarden?.name || 'Dr. Rajesh Kumar',
    designation: currentWarden?.designation || 'Chief Warden & Associate Professor',
    department: currentWarden?.department || 'School of Computer Science & Engineering',
    phone: currentWarden?.phone || '+91 98765 43210',
    emergencyPhone: currentWarden?.emergencyPhone || '+91 98765 43299',
    email: currentWarden?.email || 'warden.bs13@lpu.in',
    alternateEmail: currentWarden?.alternateEmail || 'rajesh.kumar@lpu.in',
    officeLocation: currentWarden?.officeLocation || 'Block B, Ground Floor, Room G-02, Hostel BS13',
    officeHours: currentWarden?.officeHours || '4:00 PM – 7:00 PM (Monday – Friday)',
    weekendHours: currentWarden?.weekendHours || '10:00 AM – 1:00 PM (Saturday)',
    status: currentWarden?.status || 'Available in Office',
    bio: currentWarden?.bio || 'Dedicated to cultivating a supportive, disciplined, and technologically enriched living environment for Hostel BS13 residents. Actively oversees room allocations, student welfare committees, and emergency student care.'
  });

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    if (currentWarden?.id) {
      updateWardenProfile(currentWarden.id, formData);
    }
    setIsEditModalOpen(false);
    showToast('Warden official profile updated successfully!', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matches rest of website) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {currentWarden?.assignedHostelName || 'Hostel BS13'} • Chief Warden Administration
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Warden Official Profile
          </h1>
          <p className="text-xs text-slate-500">
            Residential welfare credentials, student jurisdiction, visiting office hours, and administrative authority.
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
            onClick={() => navigate('/warden/dashboard')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Building className="h-3.5 w-3.5 text-slate-500" />
            <span>Warden Console</span>
          </button>
        </div>
      </div>

      {/* ── Main Profile Summary Card ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <img
              src={currentWarden?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80'}
              alt={formData.name}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-cover border border-slate-200 shadow-2xs"
            />
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                  Chief Residential Warden
                </span>
                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800 border border-blue-200">
                  {currentWarden?.assignedHostelName || 'Hostel BS13'}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {formData.name}
              </h2>
              <p className="text-xs font-semibold text-teal-700">
                {formData.designation} • {formData.department}
              </p>
              <p className="text-[11px] text-slate-500">
                {currentWarden?.qualifications || 'Ph.D. in Network Security (IIT Delhi), M.Tech (CSE)'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-emerald-50 border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{formData.status}</span>
            </span>
          </div>
        </div>

        {/* Bio */}
        <div className="rounded-xl bg-slate-50/70 p-3.5 border border-slate-100 text-xs text-slate-600 leading-relaxed space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Warden Biography &amp; Mentorship</span>
          <p>{formData.bio}</p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Office Hours & Location */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Clock className="h-4 w-4 text-teal-600" />
              <span>Office Cabin &amp; Visiting Hours</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Office Cabin:</span>
                <span className="font-semibold text-slate-800">{formData.officeLocation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Weekday Visiting Hours:</span>
                <span className="font-bold text-teal-700">{formData.officeHours}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Weekend Availability:</span>
                <span className="font-semibold text-slate-800">{formData.weekendHours}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Direct Intercom:</span>
                <span className="font-mono font-bold text-slate-800">{currentWarden?.intercom || 'Ext. 2101'}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Contact & Emergency Escalation */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Phone className="h-4 w-4 text-teal-600" />
              <span>Official Contacts &amp; Hotline</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Direct Phone:</span>
                <span className="font-bold text-teal-700">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">24/7 Emergency Hotline:</span>
                <span className="font-bold text-rose-600">{formData.emergencyPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Official Warden Email:</span>
                <span className="font-semibold text-slate-800 truncate pl-2">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Academic Faculty Email:</span>
                <span className="font-semibold text-slate-800 truncate pl-2">{formData.alternateEmail}</span>
              </div>
            </div>
          </div>

          {/* Card 3: Jurisdictions & Oversight */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <ShieldCheck className="h-4 w-4 text-teal-600" />
              <span>Jurisdiction &amp; Sanctioning Authority</span>
            </h3>
            <ul className="space-y-1.5 text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>Hostel Application &amp; Bed Allocation Final Authorization</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>Leave Sanctions &amp; Verified Outstation Night Gate Passes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>Mutual Room Shifting Verification &amp; Tenancy Appeals</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>Maintenance Staff Work Orders &amp; Repair Inspections</span>
              </li>
            </ul>
          </div>

          {/* Card 4: Supervised Capacity & Assistants */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Users className="h-4 w-4 text-teal-600" />
              <span>Supervised Blocks &amp; Resident Capacity</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Assigned Residence:</span>
                <span className="font-bold text-slate-900">{currentWarden?.assignedHostelName || 'Hostel BS13'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Supervised Corridors:</span>
                <span className="font-semibold text-slate-800">Block A (8 Floors) &amp; Block B (8 Floors)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Current Occupancy:</span>
                <span className="font-bold text-emerald-700">218 Residents / 260 Beds (84%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Assistant Night Officers:</span>
                <span className="font-semibold text-slate-800">Dr. Harpreet Singh, Mr. Gurpreet Sandhu</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Security & Password Management Card ── */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
            <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
              <Key className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Security &amp; Warden Account Password</h3>
              <p className="text-[11px] text-slate-500">
                You can change the temporary generated password to your personal secure password at any time.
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

      {/* ── EDIT WARDEN PROFILE MODAL ── */}
      {isEditModalOpen && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Update Warden Profile"
          subtitle={`Chief Warden • ${currentWarden?.assignedHostelName || 'Hostel BS13'}`}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleEditSubmit} className="space-y-3.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

              <div>
                <label className="block font-bold text-slate-700 mb-1">Live Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold focus:border-teal-500 focus:outline-none"
                >
                  <option value="Available in Office">Available in Office</option>
                  <option value="On Campus Rounds">On Campus Rounds</option>
                  <option value="In Meeting">In Meeting</option>
                  <option value="Off-Duty">Off-Duty</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Direct Calling Phone *</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">24/7 Emergency Hotline *</label>
                <input
                  type="text"
                  value={formData.emergencyPhone}
                  onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Office Cabin Location *</label>
                <input
                  type="text"
                  value={formData.officeLocation}
                  onChange={(e) => setFormData({ ...formData, officeLocation: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Visiting Hours *</label>
                <input
                  type="text"
                  value={formData.officeHours}
                  onChange={(e) => setFormData({ ...formData, officeHours: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Warden Bio / Statement</label>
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
