// src/pages/warden/WardenAllocations.jsx
import React, { useState, useMemo } from 'react';
import {
  GitMerge,
  Building,
  Users,
  Sparkles,
  BedDouble,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sliders,
  Eye,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenAllocations() {
  const { currentUser } = useAuth();
  const { rooms, students, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  const [activeTab, setActiveTab] = useState('matrix'); // 'matrix' | 'pairings'
  const [searchQuery, setSearchQuery] = useState('');
  const [floorFilter, setFloorFilter] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Filtered rooms
  const filteredRooms = useMemo(() => {
    return rooms.filter((r) => {
      const matchesSearch =
        r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.block.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesFloor =
        floorFilter === 'all' || String(r.floor) === String(floorFilter);

      return matchesSearch && matchesFloor;
    });
  }, [rooms, searchQuery, floorFilter]);

  // Compatibility pairings derived from mock students
  const samplePairs = [
    {
      id: 'pair-1',
      room: 'B-811',
      student1: { name: 'L Jithesh', regNo: '12400002', avatar: '/l-jithesh.jpg', tendency: 'Ambivert coder & quiet learner' },
      student2: { name: 'Aryan Sharma', regNo: '2022CSE042', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&q=80', tendency: 'Night owl focused study' },
      score: 94,
      sleepSync: '95% (Both study till 1:30 AM)',
      cleanlinessSync: '92% (High standard cleanliness)',
      noiseSync: '90% (Low noise tolerance)',
      status: 'Optimal Match'
    },
    {
      id: 'pair-2',
      room: 'B-102',
      student1: { name: 'Arjun Kapoor', regNo: '12400004', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=128&q=80', tendency: 'Early bird & athlete' },
      student2: { name: 'Rohan Mehra', regNo: '2023ECE045', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80', tendency: 'Morning runner & quiet reader' },
      score: 89,
      sleepSync: '90% (Wake at 6:30 AM)',
      cleanlinessSync: '88% (Moderate sharing)',
      noiseSync: '92% (Quiet study preferred)',
      status: 'Optimal Match'
    },
    {
      id: 'pair-3',
      room: 'B-204',
      student1: { name: 'Naveen Jindal', regNo: '12400005', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80', tendency: 'Tech club organizer' },
      student2: { name: 'Devendra K. Rao', regNo: '2022CSE051', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=128&q=80', tendency: 'Competitive programmer' },
      score: 91,
      sleepSync: '94% (Flexible study schedules)',
      cleanlinessSync: '89% (Organized desks)',
      noiseSync: '88% (Headphones used)',
      status: 'Optimal Match'
    }
  ];

  const handlePublishAllocations = () => {
    showToast('Allocations published to student resident portal!', 'success');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Allocation Engine &amp; Review
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Allocation Review &amp; Room Matrix
          </h1>
          <p className="text-xs text-slate-500">
            Audit AI-suggested roommate pairings, verify mutual preference synergy, and confirm corridor allotments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handlePublishAllocations}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Publish Allotment List</span>
          </button>
        </div>
      </div>

      {/* ── Operational Metric Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Rooms Managed</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{rooms.length}</p>
          <p className="text-[11px] text-slate-400">Across 8 floors in Block B</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Average Match Synergy</span>
          <p className="text-2xl font-black text-teal-800 mt-1">91.4%</p>
          <p className="text-[11px] text-teal-700/80">35-factor compatibility model</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Occupancy Rate</span>
          <p className="text-2xl font-black text-blue-800 mt-1">92.8%</p>
          <p className="text-[11px] text-blue-700/80">232 beds assigned of 250</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Warden Overrides</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">0 Active</p>
          <p className="text-[11px] text-emerald-700/80">Zero unresolved conflicts</p>
        </div>
      </div>

      {/* ── Tab Switcher ── */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('matrix')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'matrix'
              ? 'border-teal-600 text-teal-700'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <BedDouble className="h-4 w-4" />
          <span>Room Inventory Matrix ({rooms.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('pairings')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'pairings'
              ? 'border-teal-600 text-teal-700'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>AI Compatibility Pairings (Top Synergies)</span>
        </button>
      </div>

      {activeTab === 'matrix' ? (
        <div className="space-y-4">
          {/* ── Search & Filter Controls ── */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by room number (e.g. B-811)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-xs text-slate-500 font-medium">Floor:</span>
              <select
                value={floorFilter}
                onChange={(e) => setFloorFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none"
              >
                <option value="all">All Floors</option>
                <option value="1">1st Floor</option>
                <option value="2">2nd Floor</option>
                <option value="8">8th Floor</option>
              </select>
            </div>
          </div>

          {/* ── Room Matrix Cards ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredRooms.map((r) => {
              const isFull = r.currentOccupancy >= r.capacity;
              return (
                <div
                  key={r.id || r.roomNumber}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-teal-300 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">{r.roomNumber}</h3>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                          Floor {r.floor}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {r.type} • {r.hasAC ? 'AC Room' : 'Non-AC'}
                      </p>
                    </div>

                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold border ${
                        isFull
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-blue-50 text-blue-800 border-blue-200'
                      }`}
                    >
                      {r.currentOccupancy} / {r.capacity} Beds
                    </span>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-2.5 space-y-1.5 text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Assigned Occupants</span>
                    {r.occupants && r.occupants.length > 0 ? (
                      r.occupants.map((occ, i) => (
                        <div key={i} className="flex items-center justify-between text-slate-700">
                          <span className="font-semibold">{occ.studentName || occ.name || `Resident ${i + 1}`}</span>
                          <span className="text-[11px] text-slate-400">{occ.rollNo || occ.regNo || 'Reg #12400002'}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-400 italic text-[11px]">Vacant beds available</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <span className="text-[11px] text-teal-700 font-semibold">
                      ₹{r.monthlyRent || '4,500'}/month
                    </span>
                    <button
                      onClick={() => {
                        setSelectedRoom(r);
                        showToast(`Viewing details for Room ${r.roomNumber}`, 'info');
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                    >
                      <Eye className="h-3 w-3" />
                      <span>Inspect</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* ── Compatibility Pairs View ── */}
          <div className="grid grid-cols-1 gap-4">
            {samplePairs.map((pair) => (
              <div
                key={pair.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 border border-teal-200">
                      Room {pair.room}
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                      {pair.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-medium">Synergy Score:</span>
                    <div className="rounded-xl bg-teal-600 px-3 py-1 text-xs font-extrabold text-white shadow-2xs">
                      {pair.score}% Match
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Student 1 */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 flex items-center gap-3">
                    <img
                      src={pair.student1.avatar}
                      alt={pair.student1.name}
                      className="h-12 w-12 rounded-full object-cover border border-slate-200"
                    />
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900 text-xs">{pair.student1.name}</p>
                      <p className="text-[11px] text-slate-400">Reg #{pair.student1.regNo}</p>
                      <p className="text-[11px] text-teal-700 font-medium">{pair.student1.tendency}</p>
                    </div>
                  </div>

                  {/* Student 2 */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 flex items-center gap-3">
                    <img
                      src={pair.student2.avatar}
                      alt={pair.student2.name}
                      className="h-12 w-12 rounded-full object-cover border border-slate-200"
                    />
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900 text-xs">{pair.student2.name}</p>
                      <p className="text-[11px] text-slate-400">Reg #{pair.student2.regNo}</p>
                      <p className="text-[11px] text-teal-700 font-medium">{pair.student2.tendency}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-600 pt-1">
                  <div className="rounded-lg bg-slate-50 p-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Sleep Schedule</span>
                    <span className="font-semibold text-slate-800">{pair.sleepSync}</span>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Cleanliness</span>
                    <span className="font-semibold text-slate-800">{pair.cleanlinessSync}</span>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Noise Tolerance</span>
                    <span className="font-semibold text-slate-800">{pair.noiseSync}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
