// src/pages/admin/AdminProfile.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Building,
  Mail,
  Phone,
  Clock,
  MapPin,
  Award,
  BookOpen,
  Edit2,
  Users,
  CheckCircle2,
  Sliders,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function AdminProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { showToast } = useApp();
  const navigate = useNavigate();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || 'Prof. K. Venkatesh',
    designation: currentUser?.designation || 'Dean of Student Welfare & Chief Residential Operations Officer',
    department: currentUser?.department || 'Directorate of Student Affairs & Welfare • Lovely Professional University',
    email: currentUser?.email || 'admin.hostels@lpu.in',
    alternateEmail: currentUser?.alternateEmail || 'k.venkatesh@lpu.in',
    phone: currentUser?.phone || '+91 1824 517200',
    mobile: currentUser?.mobile || '+91 98765 43200',
    intercom: currentUser?.intercom || 'Ext. 1001',
    officeLocation: currentUser?.officeLocation || 'Administrative Block A, 3rd Floor, Executive Suite 302, Main Campus',
    officeHours: currentUser?.officeHours || '09:30 AM – 05:30 PM (Monday – Friday)',
    status: currentUser?.status || 'In Executive Office',
    bio: currentUser?.bio || 'Leading university-wide residential initiatives, policy formulation for 18,000+ campus residents, algorithm-assisted compatibility housing, and rapid grievance escalation frameworks.'
  });

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditModalOpen(false);
    showToast('Administrator profile & credentials updated successfully!', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matches rest of website) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <ShieldCheck className="h-3 w-3 text-[#105d58]" />
            Directorate of Student Welfare • Chief Administrative Authority
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Administrator Profile &amp; Governance
          </h1>
          <p className="text-xs text-slate-500">
            Institutional executive credentials, allocation engine policy jurisdiction, and campus residential governance.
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
            onClick={() => navigate('/admin/dashboard')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Building className="h-3.5 w-3.5 text-slate-500" />
            <span>Admin Overview</span>
          </button>
        </div>
      </div>

      {/* ── Main Profile Summary Card ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'}
              alt={formData.name}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-cover border border-slate-200 shadow-2xs"
            />
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                  Dean of Student Welfare
                </span>
                <span className="rounded-md bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-800 border border-purple-200">
                  Root System Administrator
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {formData.name}
              </h2>
              <p className="text-xs font-semibold text-teal-700">
                {formData.designation}
              </p>
              <p className="text-[11px] text-slate-500">
                Ph.D. in Educational Administration (IIM Ahmedabad), M.S. (BITS Pilani)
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
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Executive Mission &amp; Governance Statement</span>
          <p>{formData.bio}</p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Secretariat & Office Cabin */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Clock className="h-4 w-4 text-teal-600" />
              <span>Executive Secretariat &amp; Office Hours</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Executive Cabin:</span>
                <span className="font-semibold text-slate-800">{formData.officeLocation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Official Office Hours:</span>
                <span className="font-bold text-teal-700">{formData.officeHours}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Administrative Intercom:</span>
                <span className="font-mono font-bold text-slate-800">{formData.intercom}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Experience in Office:</span>
                <span className="font-semibold text-slate-800">22+ Years Institutional Governance</span>
              </div>
            </div>
          </div>

          {/* Card 2: Official Contact & Direct Line */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Phone className="h-4 w-4 text-teal-600" />
              <span>Executive Contacts &amp; Official Lines</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Boardline Secretariat:</span>
                <span className="font-bold text-teal-700">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Direct Executive Mobile:</span>
                <span className="font-bold text-slate-800">{formData.mobile}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Official Directorate Email:</span>
                <span className="font-semibold text-slate-800 truncate pl-2">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Personal Institutional Email:</span>
                <span className="font-semibold text-slate-800 truncate pl-2">{formData.alternateEmail}</span>
              </div>
            </div>
          </div>

          {/* Card 3: Institutional Privileges */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <ShieldCheck className="h-4 w-4 text-teal-600" />
              <span>Institutional Privileges &amp; Policy Authority</span>
            </h3>
            <ul className="space-y-1.5 text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>Heuristic Allocation Engine Policy Weights &amp; Rules Configuration</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>University-Wide Warden Appointments &amp; Shift Rotation Approvals</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>Inter-Hostel Cross-Gender &amp; Special Needs Room Sanctioning</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>Disciplinary Board Chairman &amp; Final Grievance Appeal Jurisdiction</span>
              </li>
            </ul>
          </div>

          {/* Card 4: Supervised Capacity */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-2.5 text-xs">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Users className="h-4 w-4 text-teal-600" />
              <span>Campus Residential Scale</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Residential Hostels:</span>
                <span className="font-bold text-slate-900">3 Major Complexes (BS13, Nilgiri, Himalaya)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Supervised Beds:</span>
                <span className="font-bold text-teal-700">590 Registered Capacity</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Current Occupancy:</span>
                <span className="font-bold text-emerald-700">499 Active Residents (84.6%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Supervised Staff &amp; Wardens:</span>
                <span className="font-semibold text-slate-800">12 Residential Wardens &amp; 48 Staff</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── EDIT ADMIN PROFILE MODAL ── */}
      {isEditModalOpen && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Update Administrator Profile"
          subtitle="Dean of Student Welfare • Directorate of Student Affairs"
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
                <label className="block font-bold text-slate-700 mb-1">Executive Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold focus:border-teal-500 focus:outline-none"
                >
                  <option value="In Executive Office">In Executive Office</option>
                  <option value="Campus Inspection">Campus Inspection</option>
                  <option value="In Academic Senate">In Academic Senate</option>
                  <option value="Off-Campus Official Visit">Off-Campus Official Visit</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Boardline Phone *</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Direct Mobile *</label>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Executive Cabin Location *</label>
                <input
                  type="text"
                  value={formData.officeLocation}
                  onChange={(e) => setFormData({ ...formData, officeLocation: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Office Hours *</label>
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
              <label className="block font-bold text-slate-700 mb-1">Executive Mission &amp; Governance Statement</label>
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
