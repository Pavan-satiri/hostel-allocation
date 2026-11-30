// src/pages/admin/RoomInventory.jsx
import React, { useState, useMemo } from 'react';
import {
  Grid3X3,
  BedDouble,
  Building,
  Search,
  Filter,
  Plus,
  CheckCircle2,
  Clock,
  Eye,
  Zap,
  DollarSign
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function RoomInventory() {
  const { rooms, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [acFilter, setAcFilter] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState(null);

  const filteredRooms = useMemo(() => {
    return rooms.filter((r) => {
      const matchesSearch =
        r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.block.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType =
        typeFilter === 'all' ||
        r.type.toLowerCase().includes(typeFilter.toLowerCase());

      const matchesAc =
        acFilter === 'all' ||
        (acFilter === 'ac' && r.hasAC) ||
        (acFilter === 'non-ac' && !r.hasAC);

      return matchesSearch && matchesType && matchesAc;
    });
  }, [rooms, searchQuery, typeFilter, acFilter]);

  const totalRooms = rooms.length;
  const totalBeds = rooms.reduce((sum, r) => sum + (r.capacity || 2), 0);
  const occupiedBeds = rooms.reduce((sum, r) => sum + (r.currentOccupancy || 0), 0);
  const vacantBeds = totalBeds - occupiedBeds;

  const handleAddRoom = () => {
    showToast('Add room modal / bulk import wizard ready', 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Grid3X3 className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Campus Inventory Matrix
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Room Inventory Directory
          </h1>
          <p className="text-xs text-slate-500">
            Audit live bed occupancies, AC/Non-AC inventories, monthly rental tiers, and maintenance reservations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleAddRoom}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Room Space</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Rooms Managed</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalRooms}</p>
          <p className="text-[11px] text-slate-400">Across residential blocks</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Total Beds</span>
          <p className="text-2xl font-black text-teal-800 mt-1">{totalBeds}</p>
          <p className="text-[11px] text-teal-700/80">Active bed spaces</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Occupied Beds</span>
          <p className="text-2xl font-black text-blue-800 mt-1">{occupiedBeds}</p>
          <p className="text-[11px] text-blue-700/80">Active key holders</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Vacant Spaces</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">{vacantBeds}</p>
          <p className="text-[11px] text-emerald-700/80">Ready for assignment</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by room (e.g. B-811)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
            <span>Type:</span>
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none"
          >
            <option value="all">All Types</option>
            <option value="double">Double Sharing</option>
            <option value="triple">Triple Sharing</option>
            <option value="single">Single Room</option>
          </select>

          <div className="flex items-center gap-1 text-xs text-slate-500 font-medium ml-2">
            <span>Climate:</span>
          </div>
          <select
            value={acFilter}
            onChange={(e) => setAcFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none"
          >
            <option value="all">All Climate</option>
            <option value="ac">AC Room</option>
            <option value="non-ac">Non-AC Room</option>
          </select>
        </div>
      </div>

      {/* ── Rooms Inventory Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Room No</th>
                <th className="py-3 px-4">Block &amp; Floor</th>
                <th className="py-3 px-4">Room Type</th>
                <th className="py-3 px-4">Bed Occupancy</th>
                <th className="py-3 px-4">Monthly Rent</th>
                <th className="py-3 px-4">Occupancy Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRooms.map((r) => {
                const isFull = r.currentOccupancy >= r.capacity;
                const isVacant = r.currentOccupancy === 0;
                return (
                  <tr key={r.id || r.roomNumber} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {r.roomNumber}
                    </td>

                    <td className="py-3 px-4 text-slate-600">
                      {r.block || 'Block B'} • Floor {r.floor}
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{r.type}</div>
                      <div className="text-[10px] text-teal-700">{r.hasAC ? 'AC Room' : 'Non-AC Room'}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-bold text-teal-800">{r.currentOccupancy}</span>
                      <span className="text-slate-400"> / {r.capacity} Beds</span>
                    </td>

                    <td className="py-3 px-4 font-semibold text-slate-700">
                      ₹{r.monthlyRent || '4,500'}/mo
                    </td>

                    <td className="py-3 px-4">
                      {isFull ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                          Fully Occupied
                        </span>
                      ) : isVacant ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200">
                          Vacant
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 border border-amber-200">
                          Partially Filled
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedRoom(r)}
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

      {/* ── Room Details Modal ── */}
      {selectedRoom && (
        <Modal
          isOpen={!!selectedRoom}
          onClose={() => setSelectedRoom(null)}
          title={`Room Profile: ${selectedRoom.roomNumber}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Location</span>
              <p className="font-bold text-slate-900 text-sm">
                Hostel BS13 • {selectedRoom.block} • Floor {selectedRoom.floor}
              </p>
              <p className="text-slate-500 text-[11px]">Type: {selectedRoom.type} ({selectedRoom.hasAC ? 'AC' : 'Non-AC'})</p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3 space-y-2">
              <span className="text-[10px] font-bold uppercase text-slate-400">Assigned Occupants</span>
              {selectedRoom.occupants && selectedRoom.occupants.length > 0 ? (
                selectedRoom.occupants.map((occ, idx) => (
                  <div key={idx} className="flex justify-between border-b border-slate-100 pb-1 text-slate-800">
                    <span className="font-bold">{occ.studentName || 'Resident Student'}</span>
                    <span className="text-slate-500">{occ.rollNo || '12400002'}</span>
                  </div>
                ))
              ) : (
                <p className="text-slate-400 italic">No students assigned to this space yet.</p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedRoom(null)}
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
