// src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Grid3X3,
  Home,
  Users2,
  CalendarDays,
  ArrowLeftRight,
  AlertCircle,
  PhoneCall,
  CreditCard,
  BellRing,
  UserCircle2,
  Users,
  ClipboardCheck,
  Split,
  ShieldAlert,
  UserCheck2,
  Megaphone,
  BarChart3,
  History,
  Building,
  Layers,
  Sliders,
  Cpu,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Columns,
  QrCode
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Sidebar({ isCollapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
  const { role } = useAuth();
  const { applications, leaves, complaints, roomTransfers } = useApp();

  const pendingLeavesCount = leaves.filter((l) => l.status === 'Pending').length;
  const pendingAppsCount = applications.filter((a) => a.status === 'Submitted' || a.status === 'Under Review').length;
  const activeComplaintsCount = complaints.filter((c) => c.status !== 'Resolved').length;
  const pendingTransfersCount = roomTransfers.filter((t) => t.wardenApprovalStatus === 'Pending').length;

  const studentLinks = [
    { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/student/compatibility-test', label: 'Assessment', icon: Sparkles },
    { to: '/student/find-roommate', label: 'Find Roommate', icon: Users2 },
    { to: '/student/compatibility-profile', label: 'Compatibility Profile', icon: UserCircle2 },
    { to: '/student/application', label: 'Hostel Application', icon: FileText },
    { to: '/student/rooms', label: 'Room Availability', icon: Grid3X3 },
    { to: '/student/my-room', label: 'My Room', icon: Home },
    { to: '/student/leave', label: 'Leave Management', icon: CalendarDays },
    { to: '/student/leave-slip', label: 'Hostel Leave Slip', icon: QrCode },
    { to: '/student/transfer', label: 'Mutual Room Shifting', icon: ArrowLeftRight },
    { to: '/student/complaints', label: 'Complaints & Repairs', icon: AlertCircle },
    { to: '/student/warden', label: 'Warden Information', icon: PhoneCall },
    { to: '/student/payments', label: 'Fees & Payments', icon: CreditCard },
    { to: '/student/announcements', label: 'Announcements', icon: BellRing },
    { to: '/student/profile', label: 'My Profile', icon: UserCheck2 },
  ];

  const wardenLinks = [
    { to: '/warden/dashboard', label: 'Warden Dashboard', icon: LayoutDashboard },
    { to: '/warden/students', label: 'Student Directory', icon: Users },
    { to: '/warden/applications', label: 'Applications', icon: ClipboardCheck, badge: pendingAppsCount },
    { to: '/warden/allocations', label: 'Allocation Review', icon: Split },
    { to: '/warden/leave-approvals', label: 'Leave Approvals', icon: CalendarDays, badge: pendingLeavesCount },
    { to: '/warden/room-transfers', label: 'Room Shifting Requests', icon: ArrowLeftRight, badge: pendingTransfersCount },
    { to: '/warden/complaints', label: 'Complaints Management', icon: AlertCircle, badge: activeComplaintsCount },
    { to: '/warden/visitors', label: 'Visitor Logs', icon: UserCheck2 },
    { to: '/warden/announcements', label: 'Broadcast Notices', icon: Megaphone },
    { to: '/warden/reports', label: 'Hostel Reports & Stats', icon: BarChart3 },
    { to: '/warden/audit', label: 'Action Audit Log', icon: History },
    { to: '/warden/profile', label: 'Warden Profile', icon: UserCheck2 },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Admin Overview', icon: LayoutDashboard },
    { to: '/admin/hostels', label: 'Hostel Management', icon: Building },
    { to: '/admin/blocks', label: 'Blocks & Floors', icon: Layers },
    { to: '/admin/rooms', label: 'Room Inventory', icon: Grid3X3 },
    { to: '/admin/students', label: 'Student Registry', icon: Users },
    { to: '/admin/wardens', label: 'Warden Management', icon: UserCheck2 },
    { to: '/admin/policies', label: 'Policy Configuration', icon: Sliders, highlight: true },
    { to: '/admin/allocation', label: 'Allocation Engine', icon: Cpu, highlight: true },
    { to: '/admin/audit', label: 'System Audit Logs', icon: History },
    { to: '/admin/reports', label: 'Analytics & Insights', icon: BarChart3 },
    { to: '/admin/settings', label: 'System Settings', icon: Settings },
    { to: '/admin/profile', label: 'Admin Profile', icon: UserCircle2 },
  ];

  const links = role === 'admin' ? adminLinks : role === 'warden' ? wardenLinks : studentLinks;
  const roleTitle = role === 'admin' ? 'Administrator' : role === 'warden' ? 'Warden Console' : 'Student Portal';

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-300 md:static ${isCollapsed ? 'w-16' : 'w-60'
          } ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        {/* Portal Header Title */}
        <div className="flex h-11 items-center justify-between border-b border-slate-100 px-4">
          {!isCollapsed && (
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {roleTitle}
            </span>
          )}
          <button
            onClick={onToggleCollapse}
            className="hidden md:flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors ml-auto"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-2.5 py-2.5 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `group relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-all duration-150 ${isActive
                    ? 'bg-[#ccfbf1] text-[#105d58] border border-[#99f6e4] shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 border border-transparent'
                  } ${isCollapsed ? 'justify-center px-0' : ''}`
                }
                title={isCollapsed ? link.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-[#105d58]' : 'text-slate-400 group-hover:text-slate-600'
                        }`}
                    />
                    {!isCollapsed && (
                      <span className="truncate flex-1 text-xs">{link.label}</span>
                    )}

                    {!isCollapsed && link.badge > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isActive
                          ? 'bg-white text-[#105d58] border border-[#99f6e4]'
                          : 'bg-rose-100 text-rose-700'
                          }`}
                      >
                        {link.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Footer info in sidebar */}
        {!isCollapsed && (
          <div className="border-t border-slate-100 p-3 bg-slate-50/50">
            <div className="rounded-xl bg-teal-50/70 p-2.5 border border-teal-100/80 text-xs">
              <p className="font-bold text-teal-900 text-[11px]">Academic Term 2026-27</p>
              <p className="text-[10px] text-teal-700 mt-0.5">Compatibility Engine Active</p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
