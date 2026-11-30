// src/pages/student/Announcements.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BellRing,
  Building,
  Pin,
  Calendar,
  User,
  Search,
  Filter,
  AlertCircle,
  Sparkles,
  Info,
  Clock,
  ChevronRight,
  Share2,
  Copy,
  Check,
  Megaphone,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

const CATEGORIES = [
  { id: 'All', label: 'All Notices' },
  { id: 'Urgent', label: 'Urgent & Important', color: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'Maintenance', label: 'Maintenance & Upkeep', color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { id: 'Notice', label: 'General Circulars', color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { id: 'Event', label: 'Hostel Events', color: 'bg-purple-50 text-purple-700 border-purple-200' }
];

export default function Announcements() {
  const { currentUser } = useAuth();
  const { announcements, showToast } = useApp();
  const navigate = useNavigate();

  const currentHostel = currentUser?.hostelName || 'Hostel BS13';

  // Filters & State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedHostelFilter, setSelectedHostelFilter] = useState('All'); // 'All' | 'BS13'
  const [detailAnnouncement, setDetailAnnouncement] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Filtered announcements
  const filtered = announcements.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) {
      return false;
    }

    if (selectedHostelFilter === 'BS13') {
      if (item.targetHostel !== currentHostel && item.targetHostel !== 'All Hostels') {
        return false;
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title?.toLowerCase().includes(q);
      const matchContent = item.content?.toLowerCase().includes(q);
      const matchAuthor = item.author?.toLowerCase().includes(q);
      if (!matchTitle && !matchContent && !matchAuthor) return false;
    }

    return true;
  });

  const pinnedItems = filtered.filter((a) => a.pinned);
  const normalItems = filtered.filter((a) => !a.pinned);

  const handleCopy = (item) => {
    navigator.clipboard.writeText(`${item.title}\n${item.content}\n- ${item.author} (${item.date})`);
    setCopiedId(item.id);
    showToast('Notice copied to clipboard!', 'info');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'Urgent':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Maintenance':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'Event':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-teal-50 text-teal-700 border-teal-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matches rest of website) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {currentHostel} • Official Notice Board
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Hostel Announcements
          </h1>
          <p className="text-xs text-slate-500">
            Administrative circulars, facility maintenance shutdowns, allocation schedules, and campus hostel activities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => navigate('/student/warden')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <User className="h-3.5 w-3.5 text-slate-500" />
            <span>Warden Office</span>
          </button>
          <button
            onClick={() => navigate('/student/complaints')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <AlertCircle className="h-3.5 w-3.5" />
            <span>Report Facility Issue</span>
          </button>
        </div>
      </div>

      {/* ── Filter Bar & Search ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search circulars by keyword, author, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs">
            <button
              onClick={() => setSelectedHostelFilter('All')}
              className={`rounded-lg px-3 py-1 font-semibold transition-all ${
                selectedHostelFilter === 'All' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Circulars
            </button>
            <button
              onClick={() => setSelectedHostelFilter('BS13')}
              className={`rounded-lg px-3 py-1 font-semibold transition-all ${
                selectedHostelFilter === 'BS13' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hostel BS13 Only
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-3 py-1.5 font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Announcements Feed ── */}
      <div className="space-y-3.5">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center space-y-2">
            <BellRing className="h-8 w-8 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">No Announcements Found</h3>
            <p className="text-xs text-slate-500">
              There are no active notices matching your current search or category filter.
            </p>
          </div>
        ) : (
          <>
            {/* Pinned Announcements */}
            {pinnedItems.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-teal-200/90 bg-gradient-to-br from-teal-50/30 to-white p-4 sm:p-5 shadow-xs hover:border-teal-300 transition-all duration-200 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-teal-100/80 pb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-teal-100/80 text-teal-800 border border-teal-200 px-2 py-0.5 text-[11px] font-bold">
                      <Pin className="h-3 w-3 rotate-45" />
                      Pinned Announcement
                    </span>
                    <span className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getCategoryBadgeClass(item.category)}`}>
                      {item.category}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      • Target: {item.targetHostel}
                    </span>
                  </div>

                  <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-slate-400" />
                    {item.date}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3
                    onClick={() => setDetailAnnouncement(item)}
                    className="text-base font-bold text-slate-900 hover:text-teal-700 cursor-pointer transition-colors"
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.content}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <User className="h-3 w-3 text-teal-600" />
                    Issued by: {item.author}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600 hover:bg-slate-50 shadow-2xs transition-colors"
                    >
                      {copiedId === item.id ? <Check className="h-3 w-3 text-teal-600" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      onClick={() => setDetailAnnouncement(item)}
                      className="rounded-lg bg-teal-600 px-3 py-1 font-bold text-white hover:bg-teal-700 shadow-2xs"
                    >
                      View Notice
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Normal Announcements */}
            {normalItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs hover:border-teal-300 transition-all duration-200 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getCategoryBadgeClass(item.category)}`}>
                      {item.category}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      • Target: {item.targetHostel}
                    </span>
                  </div>

                  <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-slate-400" />
                    {item.date}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3
                    onClick={() => setDetailAnnouncement(item)}
                    className="text-sm font-bold text-slate-900 hover:text-teal-700 cursor-pointer transition-colors"
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.content}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <User className="h-3 w-3 text-teal-600" />
                    Issued by: {item.author}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600 hover:bg-slate-50 shadow-2xs transition-colors"
                    >
                      {copiedId === item.id ? <Check className="h-3 w-3 text-teal-600" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      onClick={() => setDetailAnnouncement(item)}
                      className="rounded-lg bg-teal-50 border border-teal-200 px-3 py-1 font-bold text-teal-800 hover:bg-teal-100 shadow-2xs"
                    >
                      View Notice
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* ── MODAL: FULL CIRCULAR NOTICE ── */}
      {detailAnnouncement && (
        <Modal
          isOpen={!!detailAnnouncement}
          onClose={() => setDetailAnnouncement(null)}
          title={detailAnnouncement.title}
          subtitle={`Issued by: ${detailAnnouncement.author} • ${detailAnnouncement.date}`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold block">Target Audience</span>
                <span className="font-semibold text-slate-800">{detailAnnouncement.targetHostel}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold block">Classification</span>
                <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${getCategoryBadgeClass(detailAnnouncement.category)}`}>
                  {detailAnnouncement.category}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-800">Circular Memorandum Content</h4>
              <p className="text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                {detailAnnouncement.content}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              <span className="text-teal-700 font-medium">Official Dispatch • Directorate of Student Welfare</span>
              <button
                type="button"
                onClick={() => setDetailAnnouncement(null)}
                className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-2xs"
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
