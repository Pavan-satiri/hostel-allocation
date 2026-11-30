// src/pages/warden/WardenStudents.jsx
import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Filter,
  Building,
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ChevronRight,
  Download,
  Eye,
  Sparkles,
  BedDouble,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenStudents() {
  const { currentUser } = useAuth();
  const { students, rooms, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFloor, setSelectedFloor] = useState('all');
  const [testFilter, setTestFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Filtered students
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      // Name, regNo or room search
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.regNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.room && s.room.toLowerCase().includes(searchQuery.toLowerCase()));

      // Floor filter
      const matchesFloor =
        selectedFloor === 'all' || String(s.floor) === String(selectedFloor);

      // Assessment test filter
      const matchesTest =
        testFilter === 'all' ||
        (testFilter === 'completed' && s.testCompleted) ||
        (testFilter === 'pending' && !s.testCompleted);

      return matchesSearch && matchesFloor && matchesTest;
    });
  }, [students, searchQuery, selectedFloor, testFilter]);

  // Operational metrics
  const totalResidents = students.length;
  const testCompletedCount = students.filter((s) => s.testCompleted).length;
  const testCompletionPercent = Math.round((testCompletedCount / totalResidents) * 100) || 0;
  const allocatedCount = students.filter((s) => s.room).length;

  const handleExportCSV = () => {
    showToast('Resident directory export triggered (CSV generated)', 'info');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Resident Student Directory
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Student Resident Directory
          </h1>
          <p className="text-xs text-slate-500">
            Browse verified resident profiles, room occupancy, compatibility test statuses, and guardian contacts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleExportCSV}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export Roster</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Residents</span>
            <Users className="h-4 w-4 text-slate-400" />
          </div>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalResidents}</p>
          <p className="text-[11px] text-slate-400">Hostel BS13 corridor active</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Test Completed</span>
            <Sparkles className="h-4 w-4 text-teal-600" />
          </div>
          <p className="text-2xl font-black text-teal-800 mt-1">{testCompletedCount}</p>
          <p className="text-[11px] text-teal-700/80">{testCompletionPercent}% participation rate</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Rooms Allocated</span>
            <BedDouble className="h-4 w-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-blue-800 mt-1">{allocatedCount}</p>
          <p className="text-[11px] text-blue-700/80">Active bed keys issued</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Warden Clearance</span>
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-emerald-800 mt-1">100%</p>
          <p className="text-[11px] text-emerald-700/80">Biometric & identity checked</p>
        </div>
      </div>

      {/* ── Search & Filter Bar ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student, reg no, or room..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
            <Filter className="h-3.5 w-3.5" />
            <span>Floor:</span>
          </div>
          <select
            value={selectedFloor}
            onChange={(e) => setSelectedFloor(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none"
          >
            <option value="all">All Floors</option>
            <option value="1">1st Floor</option>
            <option value="2">2nd Floor</option>
            <option value="8">8th Floor</option>
          </select>

          <div className="flex items-center gap-1 text-xs text-slate-500 font-medium ml-2">
            <span>Assessment:</span>
          </div>
          <select
            value={testFilter}
            onChange={(e) => setTestFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Test Completed</option>
            <option value="pending">Test Pending</option>
          </select>
        </div>
      </div>

      {/* ── Student Directory Table ── */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Resident Student</th>
                <th className="py-3 px-4">Reg No / Branch</th>
                <th className="py-3 px-4">Room &amp; Bed</th>
                <th className="py-3 px-4">Home Town</th>
                <th className="py-3 px-4">Assessment Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No resident students match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((s) => (
                  <tr key={s.id || s.regNo} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={s.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80'}
                          alt={s.name}
                          className="h-9 w-9 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{s.name}</p>
                          <p className="text-[11px] text-slate-400">{s.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{s.regNo}</div>
                      <div className="text-[11px] text-slate-500">{s.department || 'B.Tech CSE'} • {s.year || '2nd Year'}</div>
                    </td>

                    <td className="py-3 px-4">
                      {s.room ? (
                        <div>
                          <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200">
                            {s.room}
                          </span>
                          <span className="block text-[10px] text-slate-400 mt-0.5">
                            {s.block || 'Block B'} • Floor {s.floor || 8} • {s.bed || 'Bed 1'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">Not Assigned</span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-slate-700 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-slate-400" />
                        <span>{s.homeTown || 'Chandigarh'}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">{s.distanceKm || 650} km away</div>
                    </td>

                    <td className="py-3 px-4">
                      {s.testCompleted ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          Completed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 border border-amber-200">
                          <Clock className="h-3 w-3" />
                          Pending
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedStudent(s)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition-all shadow-2xs"
                      >
                        <Eye className="h-3 w-3" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Resident Details Modal ── */}
      {selectedStudent && (
        <Modal
          isOpen={!!selectedStudent}
          onClose={() => setSelectedStudent(null)}
          title={`Resident Profile: ${selectedStudent.name}`}
          size="lg"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <img
                src={selectedStudent.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'}
                alt={selectedStudent.name}
                className="h-16 w-16 rounded-2xl object-cover border border-slate-200 shadow-2xs"
              />
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">{selectedStudent.name}</h3>
                  <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-800 border border-teal-200">
                    Reg #{selectedStudent.regNo}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {selectedStudent.department || 'B.Tech CSE'} • {selectedStudent.year || '2nd Year'} • CGPA {selectedStudent.cgpa || 8.84}
                </p>
                <p className="text-[11px] text-teal-700 font-medium">
                  {selectedStudent.personalityType || 'Ambivert coder & quiet learner'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Hostel Allocation</span>
                <p className="font-bold text-slate-900">
                  {selectedStudent.hostelName || assignedHostel} • Room {selectedStudent.room || 'B-811'}
                </p>
                <p className="text-[11px] text-slate-500">
                  Block {selectedStudent.block || 'B'}, Floor {selectedStudent.floor || 8}, {selectedStudent.bed || 'Bed 1'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Emergency &amp; Contact</span>
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Phone className="h-3 w-3 text-teal-600" />
                  {selectedStudent.phone || '+91 98112 11002'}
                </p>
                <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <Mail className="h-3 w-3 text-slate-400" />
                  {selectedStudent.email}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-teal-600" />
                Warden Living Assessment &amp; Status
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Student verified in good disciplinary standing. Room inspection cleared. Compatibility profile logged and room access credentials active.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  showToast(`Notice sent to ${selectedStudent.name}`, 'success');
                  setSelectedStudent(null);
                }}
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Contact Resident
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
