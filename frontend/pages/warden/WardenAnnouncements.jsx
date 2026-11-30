// src/pages/warden/WardenAnnouncements.jsx
import React, { useState, useMemo } from 'react';
import {
  Megaphone,
  Building,
  Search,
  Filter,
  Plus,
  Pin,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Send,
  Eye,
  Clock,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/Modal';

export default function WardenAnnouncements() {
  const { currentUser } = useAuth();
  const { announcements, createAnnouncement, showToast } = useApp();

  const assignedHostel = currentUser?.assignedHostelName || 'Hostel BS13';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);

  // New announcement form
  const [formData, setFormData] = useState({
    title: '',
    category: 'General',
    importance: 'High',
    pinned: false,
    content: ''
  });

  // Filtered announcements
  const filteredAnnouncements = useMemo(() => {
    return announcements.filter((a) => {
      const matchesSearch =
        (a.title && a.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (a.content && a.content.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'all' ||
        (a.category && a.category.toLowerCase() === selectedCategory.toLowerCase());

      return matchesSearch && matchesCategory;
    });
  }, [announcements, searchQuery, selectedCategory]);

  // Operational metrics
  const totalNotices = announcements.length;
  const pinnedCount = announcements.filter((a) => a.pinned).length;
  const maintenanceCount = announcements.filter((a) => a.category === 'Maintenance').length;

  const handlePublishSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      showToast('Please provide both notice title and content', 'warning');
      return;
    }

    createAnnouncement({
      ...formData,
      targetHostel: assignedHostel,
      author: currentUser?.name || 'Dr. Rajesh Kumar (Warden)'
    });

    setIsPublishModalOpen(false);
    setFormData({
      title: '',
      category: 'General',
      importance: 'High',
      pinned: false,
      content: ''
    });
    showToast('Notice published successfully to resident portal!', 'success');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {assignedHostel} • Official Resident Broadcast System
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Broadcast Notices &amp; Circulars
          </h1>
          <p className="text-xs text-slate-500">
            Publish urgent notices, scheduled maintenance alerts, and residential guidelines directly to student portals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsPublishModalOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Publish Notice</span>
          </button>
        </div>
      </div>

      {/* ── Metric Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Circulars</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalNotices}</p>
          <p className="text-[11px] text-slate-400">Active bulletin items</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Pinned Bulletins</span>
          <p className="text-2xl font-black text-teal-800 mt-1">{pinnedCount}</p>
          <p className="text-[11px] text-teal-700/80">Promoted to top of feed</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Maintenance Advisories</span>
          <p className="text-2xl font-black text-amber-800 mt-1">{maintenanceCount}</p>
          <p className="text-[11px] text-amber-700/80">Power &amp; water notices</p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Student Reach</span>
          <p className="text-2xl font-black text-blue-800 mt-1">100%</p>
          <p className="text-[11px] text-blue-700/80">Delivered on portal login</p>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search circulars by title or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['all', 'General', 'Maintenance', 'Curfew', 'Sports'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                selectedCategory === cat
                  ? 'bg-teal-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'all' ? 'All Notices' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Circulars Feed ── */}
      <div className="space-y-3.5">
        {filteredAnnouncements.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-400 shadow-xs">
            No notices match your search criteria.
          </div>
        ) : (
          filteredAnnouncements.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 sm:p-5 shadow-xs transition-all space-y-3 bg-white ${
                item.pinned ? 'border-teal-200 bg-teal-50/20' : 'border-slate-200 hover:border-teal-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  {item.pinned && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800 border border-teal-200">
                      <Pin className="h-2.5 w-2.5 fill-teal-800" />
                      Pinned Bulletin
                    </span>
                  )}
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                    {item.category || 'General'}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {item.date || 'Today'}
                  </span>
                </div>

                <span className="text-[11px] text-teal-700 font-semibold">
                  By {item.author || 'Dr. Rajesh Kumar'}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed whitespace-pre-line">
                  {item.content}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="text-[11px] text-slate-400">
                  Target: <strong>{item.targetHostel || assignedHostel}</strong>
                </span>
                <button
                  onClick={() => setSelectedNotice(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  <Eye className="h-3 w-3" />
                  <span>Inspect</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── Publish Notice Modal ── */}
      {isPublishModalOpen && (
        <Modal
          isOpen={isPublishModalOpen}
          onClose={() => setIsPublishModalOpen(false)}
          title="Broadcast Official Circular"
          size="lg"
        >
          <form onSubmit={handlePublishSubmit} className="space-y-4">
            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Circular Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Mandatory Corridor Silence Hours During End-Term Examinations"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-semibold text-slate-800 focus:border-teal-500 focus:outline-none"
                >
                  <option value="General">General Notice</option>
                  <option value="Maintenance">Maintenance &amp; Utilities</option>
                  <option value="Curfew">Curfew &amp; Discipline</option>
                  <option value="Sports">Sports &amp; Recreation</option>
                  <option value="Health">Health &amp; Sanitization</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Target Audience</label>
                <input
                  type="text"
                  disabled
                  value={`${assignedHostel} Residents`}
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-xs text-slate-500"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700">Circular Notice Body</label>
              <textarea
                rows="4"
                required
                placeholder="Write the full instructions, dates, timings, and consequences for non-compliance..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 pt-1 text-xs text-slate-700">
              <input
                type="checkbox"
                id="pinNotice"
                checked={formData.pinned}
                onChange={(e) => setFormData({ ...formData, pinned: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <label htmlFor="pinNotice" className="font-semibold cursor-pointer">
                Pin this notice to top of student resident dashboard
              </label>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsPublishModalOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
              >
                Publish Broadcast
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ── View Notice Modal ── */}
      {selectedNotice && (
        <Modal
          isOpen={!!selectedNotice}
          onClose={() => setSelectedNotice(null)}
          title={selectedNotice.title}
          size="md"
        >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between text-slate-500 border-b border-slate-100 pb-2">
              <span>{selectedNotice.category} • {selectedNotice.date || 'Today'}</span>
              <span className="font-semibold text-teal-700">{selectedNotice.author}</span>
            </div>
            <p className="text-slate-800 leading-relaxed whitespace-pre-line text-sm">
              {selectedNotice.content}
            </p>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedNotice(null)}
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
