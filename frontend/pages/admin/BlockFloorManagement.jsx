// src/pages/admin/BlockFloorManagement.jsx
import React, { useState } from 'react';
import {
  Layers,
  Building,
  Building2,
  Users,
  BedDouble,
  Search,
  Filter,
  Plus,
  CheckCircle2,
  ShieldCheck,
  Flame,
  Wifi,
  Droplets,
  Eye
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function BlockFloorManagement() {
  const { hostels, showToast } = useApp();

  const [selectedHostelId, setSelectedHostelId] = useState(hostels[0]?.id || 'hostel-1');
  const [selectedBlock, setSelectedBlock] = useState('Block B');
  const [inspectFloor, setInspectFloor] = useState(null);

  const activeHostel = hostels.find((h) => h.id === selectedHostelId) || hostels[0];

  const floorsData = [
    { floorNum: 'Ground Floor', rooms: 10, capacity: 20, occupied: 19, accessible: true, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '1st Floor', rooms: 12, capacity: 24, occupied: 23, accessible: false, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '2nd Floor', rooms: 12, capacity: 24, occupied: 22, accessible: false, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '3rd Floor', rooms: 12, capacity: 24, occupied: 24, accessible: false, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '4th Floor', rooms: 12, capacity: 24, occupied: 21, accessible: false, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '5th Floor', rooms: 12, capacity: 24, occupied: 22, accessible: false, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '6th Floor', rooms: 12, capacity: 24, occupied: 23, accessible: false, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '7th Floor', rooms: 12, capacity: 24, occupied: 22, accessible: false, waterCooler: true, fireSafety: 'Passed' },
    { floorNum: '8th Floor', rooms: 14, capacity: 28, occupied: 26, accessible: false, waterCooler: true, fireSafety: 'Passed' }
  ];

  const handleAddCorridor = () => {
    showToast('Corridor expansion workflow initiated', 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Layers className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Block &amp; Vertical Floor Hierarchy
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Blocks &amp; Floor Infrastructure
          </h1>
          <p className="text-xs text-slate-500">
            Audit corridor wings, elevator connectivity, floor-level occupancy density, and emergency amenities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleAddCorridor}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Block Corridor</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Blocks</span>
          <p className="text-2xl font-black text-slate-900 mt-1">6 Blocks</p>
          <p className="text-[11px] text-slate-400">Main &amp; North campus</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Floors Maintained</span>
          <p className="text-2xl font-black text-teal-800 mt-1">36 Levels</p>
          <p className="text-[11px] text-teal-700/80">With biometric turnstiles</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Elevator Uptime</span>
          <p className="text-2xl font-black text-blue-800 mt-1">99.2%</p>
          <p className="text-[11px] text-blue-700/80">Dual high-speed lifts</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Safety Clearance</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">100%</p>
          <p className="text-[11px] text-emerald-700/80">Fire audit approved</p>
        </div>
      </div>

      {/* ── Facility Selector ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-bold text-slate-700">Hostel:</span>
          {hostels.map((h) => (
            <button
              key={h.id}
              onClick={() => setSelectedHostelId(h.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                selectedHostelId === h.id
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {h.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-bold text-slate-700">Corridor Block:</span>
          {['Block A', 'Block B'].map((blk) => (
            <button
              key={blk}
              onClick={() => setSelectedBlock(blk)}
              className={`rounded-xl px-3 py-1 text-xs font-semibold transition-all ${
                selectedBlock === blk
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {blk}
            </button>
          ))}
        </div>
      </div>

      {/* ── Floors Grid Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Floor Level</th>
                <th className="py-3 px-4">Rooms</th>
                <th className="py-3 px-4">Bed Occupancy</th>
                <th className="py-3 px-4">Occupancy %</th>
                <th className="py-3 px-4">Special Amenities</th>
                <th className="py-3 px-4">Fire Compliance</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {floorsData.map((f, i) => {
                const percent = Math.round((f.occupied / f.capacity) * 100);
                return (
                  <tr key={i} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {f.floorNum}
                    </td>

                    <td className="py-3 px-4 text-slate-700 font-semibold">
                      {f.rooms} Rooms
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-bold text-teal-800">{f.occupied}</span>
                      <span className="text-slate-400"> / {f.capacity} Beds</span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-teal-600 h-2 rounded-full"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="font-bold text-slate-700 text-[11px]">{percent}%</span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        {f.accessible && (
                          <span className="rounded-md bg-purple-50 px-1.5 py-0.5 text-[10px] font-bold text-purple-700 border border-purple-200">
                            PWD Accessible
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px]">
                          <Wifi className="h-3 w-3 text-teal-600" />
                          Gigabit Wi-Fi
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px]">
                          <Droplets className="h-3 w-3 text-blue-500" />
                          RO Station
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" />
                        Certified
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setInspectFloor(f)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Floor Details Modal ── */}
      {inspectFloor && (
        <Modal
          isOpen={!!inspectFloor}
          onClose={() => setInspectFloor(null)}
          title={`Floor Infrastructure: ${inspectFloor.floorNum}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Wing Location</span>
              <p className="font-bold text-slate-900 text-sm">
                {activeHostel.name} • {selectedBlock} • {inspectFloor.floorNum}
              </p>
              <p className="text-slate-500 text-[11px]">Equipped with high-resolution CCTV corridors and emergency evacuation stairwell.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Total Rooms</span>
                <p className="font-bold text-slate-900 text-sm">{inspectFloor.rooms} Double AC Rooms</p>
              </div>
              <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase text-teal-700">Occupancy</span>
                <p className="font-bold text-teal-900 text-sm">{inspectFloor.occupied} / {inspectFloor.capacity} Beds</p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setInspectFloor(null)}
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
