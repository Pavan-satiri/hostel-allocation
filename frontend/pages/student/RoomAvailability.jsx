// src/pages/student/RoomAvailability.jsx
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Home,
  Check,
  Bed,
  Sparkles,
  Wind,
  Fan,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  ArrowRight,
  Info,
  Search,
  CheckCircle2,
  Lock,
  Layers,
  MapPin,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

// ── Step 1: Room Types ──
const ROOM_TYPES = [
  {
    id: 'studio_ac',
    title: 'Studio Apartment Air Conditioned',
    subtitle: '(Attached Washroom)',
    tag: 'Premium Luxury',
    icon: Sparkles
  },
  {
    id: 'std_ac',
    title: 'Standard Air Conditioned',
    subtitle: '(Attached Washroom)',
    tag: 'Most Popular',
    icon: Wind
  },
  {
    id: 'std_cooler',
    title: 'Standard Air Cooled',
    subtitle: '(Attached Washroom)',
    tag: 'Economical',
    icon: Fan
  }
];

// ── Step 2: Seater Categories per Room Type ──
const SEATER_CATEGORIES = {
  studio_ac: [
    {
      id: 'studio_ac_2',
      title: 'Studio Apartment Air Conditioned 2 Seater',
      tag: '(With Pantry) (Limited Seats Left)',
      priceFormatted: 'INR : 150000.00',
      price: 150000,
      seater: 2
    },
    {
      id: 'studio_ac_3_pantry',
      title: 'Studio Apartment Air Conditioned 3 Seater',
      tag: '(With Pantry) (Limited Seats Left)',
      priceFormatted: 'INR : 130000.00',
      price: 130000,
      seater: 3
    },
    {
      id: 'studio_ac_4',
      title: 'Studio Apartment Air Conditioned 4 Seater',
      tag: '(Attached Washroom)',
      priceFormatted: 'INR : 115000.00',
      price: 115000,
      seater: 4
    },
    {
      id: 'studio_ac_3',
      title: 'Studio Apartment Air Conditioned 3 Seater',
      tag: '(Attached Washroom)',
      priceFormatted: 'INR : 120000.00',
      price: 120000,
      seater: 3
    }
  ],
  std_ac: [
    {
      id: 'std_ac_2',
      title: 'Standard Air Conditioned 2 Seater',
      tag: '(Attached Washroom) (Limited Seats Left)',
      priceFormatted: 'INR : 110000.00',
      price: 110000,
      seater: 2
    },
    {
      id: 'std_ac_3',
      title: 'Standard Air Conditioned 3 Seater',
      tag: '(Attached Washroom)',
      priceFormatted: 'INR : 95000.00',
      price: 95000,
      seater: 3
    },
    {
      id: 'std_ac_4',
      title: 'Standard Air Conditioned 4 Seater',
      tag: '(Attached Washroom)',
      priceFormatted: 'INR : 85000.00',
      price: 85000,
      seater: 4
    },
    {
      id: 'std_ac_1',
      title: 'Standard Air Conditioned 1 Seater',
      tag: '(Attached Washroom - High Demand)',
      priceFormatted: 'INR : 140000.00',
      price: 140000,
      seater: 1
    }
  ],
  std_cooler: [
    {
      id: 'std_cooler_2',
      title: 'Standard Air Cooled 2 Seater',
      tag: '(Attached Washroom)',
      priceFormatted: 'INR : 85000.00',
      price: 85000,
      seater: 2
    },
    {
      id: 'std_cooler_3',
      title: 'Standard Air Cooled 3 Seater',
      tag: '(Attached Washroom)',
      priceFormatted: 'INR : 75000.00',
      price: 75000,
      seater: 3
    },
    {
      id: 'std_cooler_4',
      title: 'Standard Air Cooled 4 Seater',
      tag: '(Attached Washroom)',
      priceFormatted: 'INR : 68000.00',
      price: 68000,
      seater: 4
    }
  ]
};

// ── Step 3: Hostels ──
const HOSTEL_OPTIONS = [
  {
    id: 'apt41',
    name: 'Boys Apartment (41-AB)',
    blocks: 'Wings A & B (6 Floors)',
    isCurrent: false
  },
  {
    id: 'res41',
    name: 'Staff Residence (41-CD)',
    blocks: 'Wings C & D (4 Floors)',
    isCurrent: false
  },
  {
    id: 'bs13',
    name: 'Boys Studios 13',
    blocks: 'Block A, Block B (8 Floors)',
    isCurrent: true
  }
];

// ── Step 4: Rooms & Seats Data ──
const ROOMS_DATA = {
  bs13: [
    {
      id: 'A503',
      roomNumber: 'A503',
      block: 'Block A',
      floor: 5,
      seater: 2,
      seats: [
        { seatId: 'A503-S1', seatLabel: 'Seat 1 (Window Side)', isOccupied: false, occupant: null },
        { seatId: 'A503-S2', seatLabel: 'Seat 2 (Desk Side)', isOccupied: false, occupant: null }
      ]
    },
    {
      id: 'B205',
      roomNumber: 'B205',
      block: 'Block B',
      floor: 2,
      seater: 3,
      seats: [
        { seatId: 'B205-S1', seatLabel: 'Seat 1 (Balcony Side)', isOccupied: true, occupant: 'Occupied' },
        { seatId: 'B205-S2', seatLabel: 'Seat 2 (Center Side)', isOccupied: false, occupant: null },
        { seatId: 'B205-S3', seatLabel: 'Seat 3 (Inner Side)', isOccupied: false, occupant: null }
      ]
    },
    {
      id: 'B418',
      roomNumber: 'B418',
      block: 'Block B',
      floor: 4,
      seater: 4,
      seats: [
        { seatId: 'B418-S1', seatLabel: 'Seat 1 (Window Left)', isOccupied: true, occupant: 'Occupied' },
        { seatId: 'B418-S2', seatLabel: 'Seat 2 (Window Right)', isOccupied: true, occupant: 'Occupied' },
        { seatId: 'B418-S3', seatLabel: 'Seat 3 (Inner Left)', isOccupied: false, occupant: null },
        { seatId: 'B418-S4', seatLabel: 'Seat 4 (Inner Right)', isOccupied: false, occupant: null }
      ]
    },
    {
      id: 'B811',
      roomNumber: 'B811',
      block: 'Block B',
      floor: 8,
      seater: 2,
      seats: [
        { seatId: 'B811-S1', seatLabel: 'Seat 1 (Window Side)', isOccupied: true, occupant: 'L Jithesh (12400002)' },
        { seatId: 'B811-S2', seatLabel: 'Seat 2 (Desk Side)', isOccupied: false, occupant: null }
      ]
    },
    {
      id: 'A204',
      roomNumber: 'A204',
      block: 'Block A',
      floor: 2,
      seater: 2,
      seats: [
        { seatId: 'A204-S1', seatLabel: 'Seat 1 (Window Side)', isOccupied: false, occupant: null },
        { seatId: 'A204-S2', seatLabel: 'Seat 2 (Desk Side)', isOccupied: true, occupant: 'Occupied' }
      ]
    }
  ],
  apt41: [
    {
      id: 'A101',
      roomNumber: 'A101',
      block: 'Wing A',
      floor: 1,
      seater: 2,
      seats: [
        { seatId: 'A101-S1', seatLabel: 'Seat 1 (Window Side)', isOccupied: false, occupant: null },
        { seatId: 'A101-S2', seatLabel: 'Seat 2 (Desk Side)', isOccupied: false, occupant: null }
      ]
    },
    {
      id: 'A304',
      roomNumber: 'A304',
      block: 'Wing A',
      floor: 3,
      seater: 3,
      seats: [
        { seatId: 'A304-S1', seatLabel: 'Seat 1 (Balcony)', isOccupied: true, occupant: 'Occupied' },
        { seatId: 'A304-S2', seatLabel: 'Seat 2 (Center)', isOccupied: false, occupant: null },
        { seatId: 'A304-S3', seatLabel: 'Seat 3 (Corner)', isOccupied: false, occupant: null }
      ]
    }
  ],
  res41: [
    {
      id: 'C201',
      roomNumber: 'C201',
      block: 'Wing C',
      floor: 2,
      seater: 2,
      seats: [
        { seatId: 'C201-S1', seatLabel: 'Seat 1 (Window Side)', isOccupied: false, occupant: null },
        { seatId: 'C201-S2', seatLabel: 'Seat 2 (Desk Side)', isOccupied: false, occupant: null }
      ]
    },
    {
      id: 'D105',
      roomNumber: 'D105',
      block: 'Wing D',
      floor: 1,
      seater: 2,
      seats: [
        { seatId: 'D105-S1', seatLabel: 'Seat 1', isOccupied: true, occupant: 'Occupied' },
        { seatId: 'D105-S2', seatLabel: 'Seat 2', isOccupied: false, occupant: null }
      ]
    }
  ]
};

export default function RoomAvailability() {
  const { currentUser } = useAuth();
  const { showToast } = useApp();
  const navigate = useNavigate();

  // Wizard Step Control (1: Room Type, 2: Seater Category, 3: Select Hostel, 4: Room & Seat)
  const [currentStep, setCurrentStep] = useState(1);

  // Selections
  const [selectedRoomType, setSelectedRoomType] = useState('studio_ac');
  const [selectedSeater, setSelectedSeater] = useState('studio_ac_2');
  const [selectedHostel, setSelectedHostel] = useState('bs13');
  const [selectedRoomId, setSelectedRoomId] = useState('A503');
  const [selectedSeatId, setSelectedSeatId] = useState('A503-S1');

  // Step 1: Handle Room Type selection & automatically advance
  const handleSelectRoomType = (typeId) => {
    setSelectedRoomType(typeId);
    const availableCategories = SEATER_CATEGORIES[typeId] || [];
    if (availableCategories.length > 0) {
      setSelectedSeater(availableCategories[0].id);
    }
    setTimeout(() => {
      setCurrentStep(2);
    }, 220);
  };

  // Step 2: Handle Seater selection & automatically advance
  const handleSelectSeater = (seaterId) => {
    setSelectedSeater(seaterId);
    setTimeout(() => {
      setCurrentStep(3);
    }, 220);
  };

  // Step 3: Handle Hostel selection & automatically advance
  const handleSelectHostel = (hostelId) => {
    setSelectedHostel(hostelId);
    const rooms = ROOMS_DATA[hostelId] || [];
    if (rooms.length > 0) {
      const room = rooms[0];
      setSelectedRoomId(room.id);
      const firstAvailable = room.seats.find((s) => !s.isOccupied);
      setSelectedSeatId(firstAvailable ? firstAvailable.seatId : null);
    }
    setTimeout(() => {
      setCurrentStep(4);
    }, 220);
  };

  // Step 4: Handle Room selection
  const handleSelectRoom = (roomId) => {
    setSelectedRoomId(roomId);
    const rooms = ROOMS_DATA[selectedHostel] || [];
    const room = rooms.find((r) => r.id === roomId);
    if (room && room.seats) {
      const firstAvailable = room.seats.find((s) => !s.isOccupied);
      setSelectedSeatId(firstAvailable ? firstAvailable.seatId : null);
    } else {
      setSelectedSeatId(null);
    }
  };

  // Step 4: Handle Seat selection
  const handleSelectSeat = (seat) => {
    if (seat.isOccupied) {
      showToast(`This seat is already occupied (${seat.occupant || 'Student'}).`, 'warning');
      return;
    }
    setSelectedSeatId(seat.seatId);
    showToast(`Selected ${seat.seatLabel}!`, 'success');
  };

  // Compute selected data objects
  const currentRoomTypeObj = useMemo(() => {
    return ROOM_TYPES.find((t) => t.id === selectedRoomType) || ROOM_TYPES[0];
  }, [selectedRoomType]);

  const currentSeaterObj = useMemo(() => {
    const list = SEATER_CATEGORIES[selectedRoomType] || [];
    return list.find((c) => c.id === selectedSeater) || list[0] || null;
  }, [selectedRoomType, selectedSeater]);

  const currentHostelObj = useMemo(() => {
    return HOSTEL_OPTIONS.find((h) => h.id === selectedHostel) || HOSTEL_OPTIONS[0];
  }, [selectedHostel]);

  const availableRooms = useMemo(() => {
    return ROOMS_DATA[selectedHostel] || [];
  }, [selectedHostel]);

  const currentRoomObj = useMemo(() => {
    return availableRooms.find((r) => r.id === selectedRoomId) || availableRooms[0] || null;
  }, [availableRooms, selectedRoomId]);

  const handleConfirmBooking = () => {
    if (!selectedSeatId) {
      showToast('Please pick an available seat first.', 'warning');
      return;
    }
    showToast(`Room ${currentRoomObj?.roomNumber} (${currentHostelObj.name}) seat selected! Opening application...`, 'success');
    navigate('/student/application', {
      state: {
        hostelId: selectedHostel,
        hostelName: currentHostelObj.name,
        roomType: currentRoomTypeObj.title,
        seater: currentSeaterObj?.seater,
        roomNumber: currentRoomObj?.roomNumber,
        seatId: selectedSeatId,
        block: currentRoomObj?.block,
        floor: currentRoomObj?.floor,
        priceFormatted: currentSeaterObj?.priceFormatted
      }
    });
  };

  // Stepper definition
  const STEPS = [
    {
      num: 1,
      title: 'Room Type',
      summary: currentRoomTypeObj.title.replace(' Apartment Air Conditioned', ' AC').replace(' Air Conditioned', ' AC')
    },
    {
      num: 2,
      title: 'Seater Category',
      summary: currentSeaterObj ? `${currentSeaterObj.seater} Seater` : 'Seater'
    },
    {
      num: 3,
      title: 'Select Hostel',
      summary: currentHostelObj.name.split('(')[0].trim()
    },
    {
      num: 4,
      title: 'Room & Seat',
      summary: selectedSeatId ? `${currentRoomObj?.roomNumber || ''} • ${selectedSeatId.split('-')[1] || ''}` : 'Pick Seat'
    }
  ];

  return (
    <div className="space-y-5 animate-fade-in py-2 max-w-6xl mx-auto">
      {/* ── Top Header Banner ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4] mb-1.5">
            <Building2 className="h-3 w-3 text-[#105d58]" />
            Lovely Professional University Accommodation
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            Room Availability & Allocation
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose room choice, occupancy, hostel residence, and your specific seat in simple sequential steps.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/student/dashboard')}
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>

      {/* ── Progressive Stepper Navigation (Sleek & Compact) ── */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-2 sm:p-2.5 shadow-xs">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {STEPS.map((s) => {
            const isPassed = currentStep > s.num;
            const isCurrent = currentStep === s.num;

            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setCurrentStep(s.num)}
                className={`flex items-center gap-2 p-2 sm:p-2.5 rounded-lg text-left transition-all ${
                  isCurrent
                    ? 'bg-[#ccfbf1]/50 border border-teal-500 ring-1 ring-teal-500/20'
                    : isPassed
                    ? 'bg-slate-50 border border-slate-200 hover:bg-slate-100/70 cursor-pointer'
                    : 'bg-white border border-slate-200/60 opacity-60 hover:opacity-80'
                }`}
              >
                <div
                  className={`h-5 w-5 sm:h-6 sm:w-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 transition-colors ${
                    isCurrent
                      ? 'bg-[#105d58] text-white shadow-xs'
                      : isPassed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isPassed ? <Check className="h-3.5 w-3.5" /> : s.num}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`text-[11px] sm:text-xs font-bold truncate ${isCurrent ? 'text-[#105d58]' : 'text-slate-800'}`}>
                    {s.title}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {isPassed || isCurrent ? s.summary : `Step ${s.num}`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Step Workspace + Summary Card ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Left 2 Cols: The Active Step Selection */}
        <div className="lg:col-span-2 space-y-4">

          {/* ══════════════════════════════════════════════
              STEP 1: SELECT ROOM TYPE
             ══════════════════════════════════════════════ */}
          {currentStep === 1 && (
            <div className="rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs animate-fade-in space-y-3.5">
              <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Select Room Type
                  </h2>
                  <p className="text-xs text-slate-500">
                    Select your preferred climate and comfort tier.
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                  Step 1 of 4
                </span>
              </div>

              {/* Grid of Cards matching Screenshot 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {ROOM_TYPES.map((type) => {
                  const isSelected = selectedRoomType === type.id;
                  const Icon = type.icon;

                  return (
                    <div
                      key={type.id}
                      onClick={() => handleSelectRoomType(type.id)}
                      className={`cursor-pointer group relative rounded-xl p-3 sm:p-3.5 transition-all duration-150 flex items-start justify-between gap-2.5 ${
                        isSelected
                          ? 'border-2 border-teal-500 bg-[#ccfbf1]/20 shadow-xs ring-1 ring-teal-500/10'
                          : 'border border-slate-200 bg-[#f8fafc] hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <Icon className={`h-3.5 w-3.5 ${isSelected ? 'text-[#105d58]' : 'text-slate-400'}`} />
                          <h3 className={`text-xs sm:text-sm font-bold leading-snug ${isSelected ? 'text-[#105d58]' : 'text-slate-900'}`}>
                            {type.title}
                          </h3>
                        </div>
                        <p className="text-[11px] text-slate-500 pl-5">
                          {type.subtitle}
                        </p>
                      </div>

                      {/* Circular Radio Indicator */}
                      <div
                        className={`h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-teal-600 bg-white'
                            : 'border-slate-300 bg-white group-hover:border-slate-400'
                        }`}
                      >
                        {isSelected && <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-teal-600" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Selecting an option advances you to seater category.
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-xs"
                >
                  <span>Continue to Seater</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════
              STEP 2: SELECT SEATER CATEGORY
             ══════════════════════════════════════════════ */}
          {currentStep === 2 && (
            <div className="rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs animate-fade-in space-y-3.5">
              <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Select Seater Category
                  </h2>
                  <p className="text-xs text-slate-500">
                    For: <strong className="text-teal-800">{currentRoomTypeObj.title}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 underline decoration-slate-300"
                  >
                    Change Room Type
                  </button>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                    Step 2 of 4
                  </span>
                </div>
              </div>

              {/* Grid of Cards matching Screenshot 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {(SEATER_CATEGORIES[selectedRoomType] || []).map((seater) => {
                  const isSelected = selectedSeater === seater.id;

                  return (
                    <div
                      key={seater.id}
                      onClick={() => handleSelectSeater(seater.id)}
                      className={`cursor-pointer group relative rounded-xl p-3 sm:p-3.5 transition-all duration-150 flex items-start justify-between gap-2.5 ${
                        isSelected
                          ? 'border-2 border-teal-500 bg-[#ccfbf1]/20 shadow-xs ring-1 ring-teal-500/10'
                          : 'border border-slate-200 bg-[#f8fafc] hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <h3 className={`text-xs sm:text-[13px] font-bold leading-snug ${isSelected ? 'text-[#105d58]' : 'text-slate-900'}`}>
                          {seater.title}
                        </h3>
                        {seater.tag && (
                          <p className="text-[11px] text-slate-500">{seater.tag}</p>
                        )}
                        <p className="text-xs sm:text-sm font-extrabold text-slate-900 pt-0.5">
                          {seater.priceFormatted}
                        </p>
                      </div>

                      {/* Circular Radio Indicator */}
                      <div
                        className={`h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-teal-600 bg-white'
                            : 'border-slate-300 bg-white group-hover:border-slate-400'
                        }`}
                      >
                        {isSelected && <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-teal-600" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous: Room Type</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-xs"
                >
                  <span>Continue to Hostel</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════
              STEP 3: SELECT HOSTEL
             ══════════════════════════════════════════════ */}
          {currentStep === 3 && (
            <div className="rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs animate-fade-in space-y-3.5">
              <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Select Hostel
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pick your preferred campus residence hall or apartment complex.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 underline decoration-slate-300"
                  >
                    Change Seater
                  </button>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                    Step 3 of 4
                  </span>
                </div>
              </div>

              {/* Grid of Cards matching Screenshot 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {HOSTEL_OPTIONS.map((hostel) => {
                  const isSelected = selectedHostel === hostel.id;

                  return (
                    <div
                      key={hostel.id}
                      onClick={() => handleSelectHostel(hostel.id)}
                      className={`cursor-pointer group relative rounded-xl p-3 sm:p-3.5 transition-all duration-150 flex items-start justify-between gap-2.5 ${
                        isSelected
                          ? 'border-2 border-teal-500 bg-[#ccfbf1]/20 shadow-xs ring-1 ring-teal-500/10'
                          : 'border border-slate-200 bg-[#f8fafc] hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <Building2 className={`h-3.5 w-3.5 ${isSelected ? 'text-[#105d58]' : 'text-slate-400'}`} />
                          <h3 className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-[#105d58]' : 'text-slate-900'}`}>
                            {hostel.name}
                          </h3>
                        </div>
                        <p className="text-[11px] text-slate-500 pl-5">
                          {hostel.blocks}
                        </p>
                        {hostel.isCurrent && (
                          <div className="pl-5 pt-0.5">
                            <span className="inline-block rounded-md bg-[#ccfbf1] px-1.5 py-0.5 text-[9px] font-bold text-[#105d58] border border-[#99f6e4]">
                              Current Student Residence
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Circular Radio Indicator */}
                      <div
                        className={`h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-teal-600 bg-white'
                            : 'border-slate-300 bg-white group-hover:border-slate-400'
                        }`}
                      >
                        {isSelected && <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-teal-600" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous: Seater Category</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-xs"
                >
                  <span>Continue to Room & Seat</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════
              STEP 4: SELECT ROOM & SELECT SEAT (SINGLE SELECTION)
             ══════════════════════════════════════════════ */}
          {currentStep === 4 && (
            <div className="rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs animate-fade-in space-y-4">
              <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Room & Single Seat Selection
                  </h2>
                  <p className="text-xs text-slate-500">
                    Hostel: <strong className="text-teal-800">{currentHostelObj.name}</strong> •{' '}
                    Tier: <strong className="text-teal-800">{currentRoomTypeObj.title} ({currentSeaterObj?.seater} Seater)</strong>
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                  Step 4 of 4
                </span>
              </div>

              {/* Side-by-Side: Select Room (Left) & Select Seat (Right) matching Screenshot 3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* Column 1: Select Room */}
                <div className="space-y-2.5">
                  <div className="border-b border-slate-200 pb-1.5 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">
                      Select Room
                    </h3>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {availableRooms.length} available
                    </span>
                  </div>

                  <div className="space-y-2">
                    {availableRooms.map((room) => {
                      const isSelected = selectedRoomId === room.id;
                      const vacantCount = room.seats.filter((s) => !s.isOccupied).length;

                      return (
                        <div
                          key={room.id}
                          onClick={() => handleSelectRoom(room.id)}
                          className={`cursor-pointer group rounded-lg p-2.5 sm:p-3 transition-all flex items-center justify-between gap-2.5 ${
                            isSelected
                              ? 'border-2 border-teal-500 bg-[#ccfbf1]/20 shadow-xs ring-1 ring-teal-500/10'
                              : 'border border-slate-200 bg-[#f8fafc] hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <p className={`text-sm font-extrabold ${isSelected ? 'text-[#105d58]' : 'text-slate-900'}`}>
                              {room.roomNumber}
                            </p>
                            <p className="text-[10px] text-slate-500">
                              {room.block} • F{room.floor} ({vacantCount} vacant)
                            </p>
                          </div>

                          {/* Circular Radio Indicator */}
                          <div
                            className={`h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'border-teal-600 bg-white'
                                : 'border-slate-300 bg-white group-hover:border-slate-400'
                            }`}
                          >
                            {isSelected && <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-teal-600" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Column 2: Select Seat (Single Selection) */}
                <div className="space-y-2.5">
                  <div className="border-b border-slate-200 pb-1.5 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">
                      Select Seat (Single Selection)
                    </h3>
                    <span className="text-[10px] font-bold text-teal-700">
                      Room {currentRoomObj?.roomNumber}
                    </span>
                  </div>

                  {currentRoomObj ? (
                    <div className="space-y-2">
                      {currentRoomObj.seats.map((seat) => {
                        const isSelected = selectedSeatId === seat.seatId;

                        return (
                          <div
                            key={seat.seatId}
                            onClick={() => handleSelectSeat(seat)}
                            className={`rounded-lg p-2.5 sm:p-3 transition-all flex items-center justify-between gap-2.5 ${
                              seat.isOccupied
                                ? 'border border-slate-200 bg-slate-50/70 opacity-60 cursor-not-allowed'
                                : isSelected
                                ? 'cursor-pointer border-2 border-teal-500 bg-[#ccfbf1]/20 shadow-xs ring-1 ring-teal-500/10'
                                : 'cursor-pointer border border-slate-200 bg-[#f8fafc] hover:bg-slate-50 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <Bed className={`h-3.5 w-3.5 shrink-0 ${seat.isOccupied ? 'text-slate-400' : isSelected ? 'text-[#105d58]' : 'text-teal-600'}`} />
                              <div className="min-w-0">
                                <p className={`text-xs font-bold truncate ${isSelected ? 'text-[#105d58]' : 'text-slate-900'}`}>
                                  {seat.seatLabel}
                                </p>
                                <p className="text-[10px] text-slate-500">
                                  {seat.isOccupied ? `Occupied (${seat.occupant || 'Student'})` : 'Vacant • Select Bed'}
                                </p>
                              </div>
                            </div>

                            {/* Radio indicator or Occupied badge */}
                            {seat.isOccupied ? (
                              <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-[9px] font-bold text-slate-600">
                                Reserved
                              </span>
                            ) : (
                              <div
                                className={`h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
                                  isSelected
                                    ? 'border-teal-600 bg-white'
                                    : 'border-slate-300 bg-white hover:border-slate-400'
                                }`}
                              >
                                {isSelected && <div className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-teal-600" />}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-dashed border-slate-200 p-5 text-center text-xs text-slate-400">
                      Select a room on the left to see available seats.
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous: Select Hostel</span>
                </button>

                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  disabled={!selectedSeatId}
                  className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-bold text-white hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs"
                >
                  <span>Confirm & Reserve Room</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Previous Steps Summary Breadcrumbs for Quick Editing */}
          {currentStep > 1 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-2.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
              <span className="font-bold text-slate-800 text-[11px]">Your Selections:</span>
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 border border-slate-200 hover:border-teal-500 font-medium text-[11px]"
              >
                <span>Type: {currentRoomTypeObj.title.split(' ')[0]} AC</span>
                <span className="text-teal-600 font-bold">✎</span>
              </button>

              {currentStep > 2 && currentSeaterObj && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 border border-slate-200 hover:border-teal-500 font-medium text-[11px]"
                >
                  <span>Seater: {currentSeaterObj.seater} Seater</span>
                  <span className="text-teal-600 font-bold">✎</span>
                </button>
              )}

              {currentStep > 3 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 border border-slate-200 hover:border-teal-500 font-medium text-[11px]"
                >
                  <span>Hostel: {currentHostelObj.name.split('(')[0].trim()}</span>
                  <span className="text-teal-600 font-bold">✎</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right 1 Col: Live Sticky Reservation Summary Card */}
        <div className="space-y-4">
          <div className="sticky top-20 rounded-xl border border-slate-200/90 bg-white p-4 sm:p-4.5 shadow-xs space-y-3.5">
            <div className="border-b border-slate-100 pb-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-block rounded-full bg-[#ccfbf1] px-2 py-0.5 text-[10px] font-bold text-[#105d58] border border-[#99f6e4]">
                  Step {currentStep} of 4 Active
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(1);
                    setSelectedRoomType('studio_ac');
                    setSelectedSeater('studio_ac_2');
                    setSelectedHostel('bs13');
                    setSelectedRoomId('A503');
                    setSelectedSeatId('A503-S1');
                    showToast('Reset selection back to Step 1.', 'info');
                  }}
                  className="text-[10px] text-slate-400 hover:text-slate-700 flex items-center gap-1"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 mt-1.5">
                Booking Summary
              </h2>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-400">Student:</span>
                <span className="font-bold text-slate-800">
                  {currentUser?.name || 'L Jithesh'}
                </span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-400">Reg No:</span>
                <span className="font-mono font-bold text-slate-800">
                  {currentUser?.regNo || '12400002'}
                </span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-400">Room Choice:</span>
                <span className="font-semibold text-slate-800 text-right max-w-[160px] truncate text-[11px]">
                  {currentRoomTypeObj.title}
                </span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-400">Seater Category:</span>
                <span className="font-semibold text-slate-800 text-right max-w-[160px] truncate text-[11px]">
                  {currentStep >= 2 ? currentSeaterObj?.title || 'Selected' : 'Pending...'}
                </span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-400">Hostel:</span>
                <span className="font-bold text-teal-700 text-right text-[11px]">
                  {currentStep >= 3 ? currentHostelObj.name : 'Pending...'}
                </span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-400">Room & Seat:</span>
                <span className="font-bold text-[#105d58] text-right text-[11px]">
                  {currentStep === 4 && selectedSeatId
                    ? `${currentRoomObj?.roomNumber || ''} (${selectedSeatId.split('-')[1]})`
                    : 'Pending...'}
                </span>
              </div>
              <div className="flex items-center justify-between pt-0.5">
                <span className="text-slate-500 font-semibold text-xs">Fee:</span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900">
                  {currentSeaterObj?.priceFormatted || 'INR : 150000.00'}
                </span>
              </div>
            </div>

            <div className="pt-1.5 space-y-1.5">
              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => Math.min(prev + 1, 4))}
                  className="w-full flex items-center justify-center gap-1.5 rounded-full bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-xs"
                >
                  <span>Proceed to Next Step</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  disabled={!selectedSeatId}
                  className="w-full flex items-center justify-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs"
                >
                  <span>Confirm & Reserve Room</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <p className="text-[10px] text-slate-400 text-center leading-normal">
                Single seat reservation locks vacancy in real time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
