// src/components/RoomCard.jsx
import React from 'react';
import { Users, Bed, Wind, Bath, Layers, AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function RoomCard({ room, onSelect, userRole = 'student' }) {
  // Color styling based on specification:
  // green for available, red for full, yellow for partially occupied, grey for maintenance
  const statusStyles = {
    available: {
      border: 'border-emerald-300 hover:border-emerald-500',
      headerBg: 'bg-emerald-50/60 text-emerald-900',
      badge: 'available',
      indicator: 'bg-emerald-500'
    },
    occupied: {
      border: 'border-rose-200 hover:border-rose-400',
      headerBg: 'bg-rose-50/50 text-rose-900',
      badge: 'occupied',
      indicator: 'bg-rose-500'
    },
    partially_occupied: {
      border: 'border-amber-300 hover:border-amber-500',
      headerBg: 'bg-amber-50/50 text-amber-900',
      badge: 'partially_occupied',
      indicator: 'bg-amber-500'
    },
    maintenance: {
      border: 'border-slate-300 hover:border-slate-400 bg-slate-50/60',
      headerBg: 'bg-slate-100 text-slate-800',
      badge: 'maintenance',
      indicator: 'bg-slate-400'
    }
  };

  const style = statusStyles[room.status] || statusStyles.available;

  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border bg-white shadow-sm transition-all duration-200 hover:shadow-md ${style.border}`}
    >
      {/* Top Header */}
      <div>
        <div className={`flex items-center justify-between border-b border-slate-100 px-4 py-3 ${style.headerBg}`}>
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${style.indicator}`} />
            <h4 className="font-bold text-slate-900 tracking-tight text-lg">{room.roomNumber}</h4>
            <span className="text-xs font-semibold text-slate-500">
              ({room.block} • Floor {room.floor})
            </span>
          </div>
          <StatusBadge status={room.status} size="sm" />
        </div>

        {/* Room Body */}
        <div className="p-4 space-y-3">
          {/* Hostel Name & Room Type */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-700">{room.hostelName}</span>
            <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-800">
              {room.roomType} Sharing
            </span>
          </div>

          {/* Bed Occupancy Meter */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 flex items-center gap-1">
                <Bed className="h-3.5 w-3.5 text-slate-400" />
                Bed Capacity
              </span>
              <span className="font-semibold text-slate-800">
                {room.occupiedBeds} / {room.capacity} Beds Occupied
              </span>
            </div>
            
            {/* Visual Bed Slot Progress */}
            <div className="flex gap-1.5 h-2 w-full rounded-full bg-slate-100 p-0.5">
              {Array.from({ length: room.capacity }).map((_, idx) => {
                const isBedOccupied = idx < room.occupiedBeds;
                return (
                  <div
                    key={idx}
                    className={`h-full flex-1 rounded-full transition-colors ${
                      room.status === 'maintenance'
                        ? 'bg-slate-300'
                        : isBedOccupied
                        ? 'bg-rose-500'
                        : 'bg-emerald-500'
                    }`}
                    title={isBedOccupied ? `Bed ${idx + 1}: Occupied` : `Bed ${idx + 1}: Available`}
                  />
                );
              })}
            </div>

            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Available Beds: <strong className="text-emerald-700">{room.availableBeds}</strong></span>
              <span>Max: {room.capacity} Person</span>
            </div>
          </div>

          {/* Key Amenities */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {room.ac && (
              <span className="inline-flex items-center gap-1 rounded bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-700 border border-teal-100">
                <Wind className="h-3 w-3" /> AC
              </span>
            )}
            {room.attachedWashroom && (
              <span className="inline-flex items-center gap-1 rounded bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700 border border-sky-100">
                <Bath className="h-3 w-3" /> Attached Bath
              </span>
            )}
            {room.facilities?.slice(0, 2).map((fac, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
              >
                {fac}
              </span>
            ))}
          </div>

          {/* Occupants Preview (if any) */}
          {room.occupants && room.occupants.length > 0 && (
            <div className="rounded-lg bg-slate-50 p-2 text-xs border border-slate-100">
              <p className="font-semibold text-slate-600 mb-1 flex items-center gap-1 text-[11px]">
                <Users className="h-3 w-3 text-slate-400" /> Current Resident(s):
              </p>
              <div className="space-y-0.5">
                {room.occupants.map((occ, idx) => (
                  <div key={idx} className="flex justify-between text-slate-700 text-[11px]">
                    <span className="truncate max-w-[140px] font-medium">• {occ.name}</span>
                    <span className="text-slate-400 text-[10px]">({occ.bedNo})</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Maintenance Notice */}
          {room.status === 'maintenance' && (
            <div className="rounded-lg bg-amber-50/70 p-2 text-[11px] text-amber-800 flex items-start gap-1.5 border border-amber-200">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>Temporarily decommissioned for maintenance & sanitization.</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Action */}
      <div className="border-t border-slate-100 bg-slate-50/50 p-3">
        {userRole === 'student' ? (
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-400 italic">
              Allocated via Policy Engine
            </span>
            <button
              onClick={() => onSelect && onSelect(room)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors shadow-2xs"
            >
              View Room Specs
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => onSelect && onSelect(room)}
              className="w-full rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 transition-colors shadow-2xs"
            >
              Manage Room Allocation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
