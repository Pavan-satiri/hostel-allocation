// src/pages/admin/WardenManagement.jsx
import React, { useState } from 'react';
import {
  UserCheck2,
  Building,
  Phone,
  Mail,
  Clock,
  MapPin,
  Plus,
  Search,
  Edit2,
  CheckCircle2,
  ShieldCheck,
  Award,
  BookOpen,
  Filter,
  UserPlus,
  Key,
  Copy
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenManagement() {
  const { wardens, hostels, updateWardenProfile, addWarden, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHostel, setSelectedHostel] = useState('All');
  const [editWarden, setEditWarden] = useState(null);

  // Appoint Warden Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createdWardenResult, setCreatedWardenResult] = useState(null);
  const [newWardenForm, setNewWardenForm] = useState({
    name: '',
    designation: 'Warden & Associate Professor',
    department: 'School of Computer Science & Engineering',
    assignedHostelName: 'Hostel BS13',
    phone: '',
    email: '',
    officeLocation: 'Block B',
    officeHours: '4:00 PM - 7:00 PM (Monday - Friday)'
  });

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    const res = await addWarden(newWardenForm);
    if (res && res.uid) {
      setCreatedWardenResult(res);
      setNewWardenForm({
        name: '',
        designation: 'Warden & Associate Professor',
        department: 'School of Computer Science & Engineering',
        assignedHostelName: 'Hostel BS13',
        phone: '',
        email: '',
        officeLocation: 'Block B',
        officeHours: '4:00 PM - 7:00 PM (Monday - Friday)'
      });
    }
  };

  // Edit Form State
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    department: '',
    officeLocation: '',
    officeHours: '',
    phone: '',
    emergencyPhone: '',
    email: '',
    status: 'Available in Office'
  });

  const filteredWardens = wardens.filter((w) => {
    if (selectedHostel !== 'All' && w.assignedHostelName !== selectedHostel) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = w.name?.toLowerCase().includes(q);
      const matchDept = w.department?.toLowerCase().includes(q);
      const matchHostel = w.assignedHostelName?.toLowerCase().includes(q);
      if (!matchName && !matchDept && !matchHostel) return false;
    }
    return true;
  });

  const handleOpenEdit = (w) => {
    setEditWarden(w);
    setFormData({
      name: w.name,
      designation: w.designation,
      department: w.department,
      officeLocation: w.officeLocation,
      officeHours: w.officeHours,
      phone: w.phone,
      emergencyPhone: w.emergencyPhone,
      email: w.email,
      status: w.status
    });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editWarden) return;

    updateWardenProfile(editWarden.id, formData);
    setEditWarden(null);
  };

  return (
    <div className="space-y-6 animate-fade-in py-2">
      {/* ── Top Header Banner (Matches Student & Warden Light UI) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Residential Oversight
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Warden Administration &amp; Faculty Profiles
          </h1>
          <p className="text-xs text-slate-500">
            Configure chief residential wardens, assigned hostel blocks, visiting office hours, emergency contact hotlines, and live availability.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => {
              setCreatedWardenResult(null);
              setShowCreateModal(true);
            }}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-sm"
          >
            <UserPlus className="h-4 w-4" />
            <span>+ Appoint Warden</span>
          </button>
          <span className="rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-800 shadow-2xs">
            Active Wardens: <strong className="text-teal-900 font-bold">{wardens.length}</strong>
          </span>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Wardens</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{wardens.length}</p>
          <p className="text-[11px] text-slate-500">Across 3 residential campuses</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Available in Office</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {wardens.filter((w) => w.status === 'Available in Office').length}
          </p>
          <p className="text-[11px] text-emerald-700/80">Active student visiting slot</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Residents Supervised</span>
          <p className="text-2xl font-black text-blue-600 mt-1">499 Beds</p>
          <p className="text-[11px] text-blue-700/80">BS13, Nilgiri, Himalaya</p>
        </div>

        <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">Night Shift Officers</span>
          <p className="text-2xl font-black text-purple-600 mt-1">
            {wardens.filter((w) => w.designation.includes('Assistant') || w.officeHours.includes('Night')).length}
          </p>
          <p className="text-[11px] text-purple-700/80">Curfew &amp; emergency duty</p>
        </div>
      </div>

      {/* ── Search & Filter ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search warden by name, department, or hostel..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs">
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

      {/* ── Warden Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredWardens.map((warden) => (
          <div
            key={warden.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 hover:border-teal-300 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={warden.avatar}
                  alt={warden.name}
                  className="h-16 w-16 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                />
                <div>
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                    {warden.assignedHostelName}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-1">{warden.name}</h3>
                  <p className="text-xs text-slate-500">{warden.designation}</p>
                </div>
              </div>

              <button
                onClick={() => handleOpenEdit(warden)}
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors"
                title="Edit Warden Profile"
              >
                <Edit2 className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Department</span>
                <span className="font-semibold text-slate-800 truncate block">{warden.department}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Status</span>
                <span className="font-bold text-emerald-700">{warden.status}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Office Cabin</span>
                <span className="font-semibold text-slate-800">{warden.officeLocation.split(',')[0]}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Visiting Hours</span>
                <span className="font-semibold text-slate-800">{warden.officeHours}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="h-3.5 w-3.5 text-teal-600" />
                <span>{warden.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="h-3.5 w-3.5 text-teal-600" />
                <span>{warden.email}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── EDIT WARDEN MODAL ── */}
      {editWarden && (
        <Modal
          isOpen={!!editWarden}
          onClose={() => setEditWarden(null)}
          title={`Edit Profile: ${editWarden.name}`}
          subtitle={`Assigned: ${editWarden.assignedHostelName}`}
          maxWidth="max-w-xl"
        >
          <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Availability Status *</label>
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
                <label className="block font-bold text-slate-700 mb-1">Designation *</label>
                <input
                  type="text"
                  value={formData.designation}
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Department / Faculty *</label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Office Location Cabin *</label>
                <input
                  type="text"
                  value={formData.officeLocation}
                  onChange={(e) => setFormData({ ...formData, officeLocation: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Office Visiting Hours *</label>
                <input
                  type="text"
                  value={formData.officeHours}
                  onChange={(e) => setFormData({ ...formData, officeHours: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Direct Phone *</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Official Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditWarden(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-5 py-2 font-bold text-white hover:bg-teal-500 shadow-xs"
              >
                Save Changes
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ── Appoint Warden Modal ── */}
      {showCreateModal && (
        <Modal
          isOpen={showCreateModal}
          onClose={() => {
            setShowCreateModal(false);
            setCreatedWardenResult(null);
          }}
          title={createdWardenResult ? "Warden Faculty Account Credentials" : "Appoint New Residential Warden"}
          size="md"
        >
          {createdWardenResult ? (
            <div className="space-y-4 text-xs">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-800">
                <div className="flex items-center gap-2 font-bold text-emerald-900 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Warden Appointed Successfully!
                </div>
                <p className="mt-1 text-emerald-700">
                  A unique 4-digit UID and secure initial password have been generated for faculty residential administration.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 font-mono">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-sans block">Warden Name</span>
                  <span className="text-slate-800 font-bold font-sans text-sm">{createdWardenResult.name}</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-sans block">Generated 4-Digit UID</span>
                    <span className="text-teal-700 font-bold text-base">{createdWardenResult.uid}</span>
                    <span className="block text-[10px] text-slate-400 font-sans">
                      (Assigned Residence: {createdWardenResult.assignedHostelName})
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(createdWardenResult.uid);
                      showToast('Warden UID copied to clipboard!', 'success');
                    }}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
                    title="Copy UID"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-sans block">Initial Password</span>
                    <span className="text-slate-800 font-bold text-sm">{createdWardenResult.initialPassword}</span>
                    <span className="block text-[10px] text-amber-600 font-sans">
                      (Warden can change password upon login from profile)
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(createdWardenResult.initialPassword);
                      showToast('Password copied to clipboard!', 'success');
                    }}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
                    title="Copy Password"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setCreatedWardenResult(null);
                  }}
                  className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-xs"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Faculty / Warden Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Anil Verma"
                  value={newWardenForm.name}
                  onChange={(e) => setNewWardenForm({ ...newWardenForm, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Designation</label>
                  <input
                    type="text"
                    value={newWardenForm.designation}
                    onChange={(e) => setNewWardenForm({ ...newWardenForm, designation: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Assigned Hostel *</label>
                  <select
                    value={newWardenForm.assignedHostelName}
                    onChange={(e) => setNewWardenForm({ ...newWardenForm, assignedHostelName: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none"
                  >
                    {hostels && hostels.length > 0 ? (
                      hostels.map((h) => (
                        <option key={h.id || h.name} value={h.name}>{h.name}</option>
                      ))
                    ) : (
                      <>
                        <option value="Hostel BS13">Hostel BS13</option>
                        <option value="Nilgiri Hall of Residence">Nilgiri Hall of Residence</option>
                        <option value="Himalaya International Residence">Himalaya International Residence</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Department</label>
                  <input
                    type="text"
                    value={newWardenForm.department}
                    onChange={(e) => setNewWardenForm({ ...newWardenForm, department: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Office Cabin</label>
                  <input
                    type="text"
                    value={newWardenForm.officeLocation}
                    onChange={(e) => setNewWardenForm({ ...newWardenForm, officeLocation: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Official Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="warden@lpu.in"
                    value={newWardenForm.email}
                    onChange={(e) => setNewWardenForm({ ...newWardenForm, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210"
                    value={newWardenForm.phone}
                    onChange={(e) => setNewWardenForm({ ...newWardenForm, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 focus:border-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-teal-100 bg-teal-50/60 p-3 text-slate-600">
                <p className="font-semibold text-teal-900 flex items-center gap-1.5">
                  <Key className="h-3.5 w-3.5 text-teal-600" />
                  Auto-Generated Credentials Rule:
                </p>
                <ul className="mt-1 list-disc list-inside space-y-0.5 text-[11px] text-teal-800">
                  <li>Warden UID will be strictly a unique <strong>4-digit number</strong> (e.g. 4001, 5821)</li>
                  <li>Initial password: <strong>Warden@&lt;uid&gt;</strong></li>
                  <li>Warden can change this password at any time from their profile</li>
                </ul>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-sm"
                >
                  Generate UID & Appoint
                </button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}
