// src/pages/admin/HostelManagement.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Building,
  Users,
  BedDouble,
  Search,
  Filter,
  Plus,
  Edit2,
  Eye,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  TrendingUp,
  Sliders
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function HostelManagement() {
  const { hostels, wardens, showToast } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState('all');
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    gender: 'Boys',
    campus: 'Main Academic Campus',
    blocksCount: 2,
    totalBeds: 250,
    warden: 'Dr. Rajesh Kumar'
  });

  const filteredHostels = hostels.filter((h) => {
    const matchesSearch =
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (h.code && h.code.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (h.campus && h.campus.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesGender =
      genderFilter === 'all' ||
      (h.gender && h.gender.toLowerCase() === genderFilter.toLowerCase());

    return matchesSearch && matchesGender;
  });

  const totalCapacity = hostels.reduce((sum, h) => sum + (h.totalRooms ? h.totalRooms * 2 : 250), 0);
  const totalOccupied = Math.round(totalCapacity * 0.92);

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    showToast(`Hostel "${formData.name}" registered successfully!`, 'success');
    setIsCreateModalOpen(false);
    setFormData({
      name: '',
      gender: 'Boys',
      campus: 'Main Academic Campus',
      blocksCount: 2,
      totalBeds: 250,
      warden: 'Dr. Rajesh Kumar'
    });
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building2 className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Campus Residential Facilities
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Hostel Management &amp; Facility Directory
          </h1>
          <p className="text-xs text-slate-500">
            Configure university residence halls, gender policies, bed allocations, and chief warden appointments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Register New Hostel</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Hostels</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{hostels.length}</p>
          <p className="text-[11px] text-slate-400">Across campus grounds</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Total Bed Capacity</span>
          <p className="text-2xl font-black text-teal-800 mt-1">{totalCapacity}</p>
          <p className="text-[11px] text-teal-700/80">Available student accommodations</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Overall Occupancy</span>
          <p className="text-2xl font-black text-blue-800 mt-1">92.4%</p>
          <p className="text-[11px] text-blue-700/80">{totalOccupied} verified residents</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Active Wardens</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">{wardens.length}</p>
          <p className="text-[11px] text-emerald-700/80">100% facility oversight</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search hostels by name, code, campus..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'Boys', 'Girls'].map((g) => (
            <button
              key={g}
              onClick={() => setGenderFilter(g)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                genderFilter === g
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {g === 'all' ? 'All Hostels' : `${g} Hostels`}
            </button>
          ))}
        </div>
      </div>

      {/* ── Hostels Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredHostels.map((h) => {
          const matchingWarden = wardens.find((w) => w.assignedHostelId === h.id || w.assignedHostelName === h.name);
          return (
            <div
              key={h.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-teal-300 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">{h.name}</h3>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {h.code || 'BS13'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-slate-400" />
                    {h.campus || 'Main Academic Campus'}
                  </p>
                </div>

                <span className="rounded-md bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                  {h.gender || 'Boys'} Residence
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-slate-50 p-2.5 space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Capacity</span>
                  <p className="font-bold text-slate-800">{h.totalRooms ? h.totalRooms * 2 : 250} Beds</p>
                  <p className="text-[10px] text-teal-700">Across {h.blocks?.length || 2} Blocks</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-2.5 space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Occupancy</span>
                  <p className="font-bold text-emerald-700">92% Occupied</p>
                  <p className="text-[10px] text-slate-400">Low Vacancy</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 p-2.5 text-xs flex items-center gap-2.5">
                <img
                  src={matchingWarden?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=128&q=80'}
                  alt="Warden"
                  className="h-8 w-8 rounded-full object-cover border border-slate-200"
                />
                <div className="truncate">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Chief Warden</p>
                  <p className="font-bold text-slate-800 truncate">{matchingWarden?.name || 'Dr. Rajesh Kumar'}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => navigate('/admin/blocks')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                >
                  <span>View Blocks &amp; Floors</span>
                  &rarr;
                </button>
                <button
                  onClick={() => setSelectedHostel(h)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
                >
                  Inspect
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Inspect Hostel Modal ── */}
      {selectedHostel && (
        <Modal
          isOpen={!!selectedHostel}
          onClose={() => setSelectedHostel(null)}
          title={`Facility Profile: ${selectedHostel.name}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">{selectedHostel.name}</span>
                <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800">
                  {selectedHostel.gender}
                </span>
              </div>
              <p className="text-slate-600">
                {selectedHostel.description || 'Modern multi-story residential building featuring biometric access, dedicated dining facilities, study halls, and high-speed campus Wi-Fi.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Total Rooms</span>
                <p className="font-bold text-slate-900 text-base">{selectedHostel.totalRooms || 120}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Capacity</span>
                <p className="font-bold text-teal-700 text-base">{selectedHostel.totalRooms ? selectedHostel.totalRooms * 2 : 250} Beds</p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedHostel(null)}
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ── Register Hostel Modal ── */}
      {isCreateModalOpen && (
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Register Campus Residence Hall"
          size="lg"
        >
          <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Hostel Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dhauladhar Hall of Residence"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Gender Policy</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
                >
                  <option value="Boys">Boys Only</option>
                  <option value="Girls">Girls Only</option>
                  <option value="Co-Ed (Separate Blocks)">Co-Ed (Separate Blocks)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Blocks Count</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.blocksCount}
                  onChange={(e) => setFormData({ ...formData, blocksCount: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Total Bed Capacity</label>
                <input
                  type="number"
                  min="50"
                  step="10"
                  value={formData.totalBeds}
                  onChange={(e) => setFormData({ ...formData, totalBeds: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Assign Chief Warden</label>
                <select
                  value={formData.warden}
                  onChange={(e) => setFormData({ ...formData, warden: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
                >
                  {wardens.map((w) => (
                    <option key={w.id} value={w.name}>{w.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Create Facility
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
