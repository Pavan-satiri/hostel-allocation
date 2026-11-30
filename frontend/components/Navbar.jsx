// src/components/Navbar.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  Bell,
  Menu,
  ChevronDown,
  LogOut,
  User,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import NotificationPanel from './NotificationPanel';

export default function Navbar({ onToggleSidebar, isSidebarCollapsed }) {
  const { currentUser, role, logout } = useAuth();
  const { notifications } = useApp();
  const navigate = useNavigate();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifPanel, setShowNotifPanel] = useState(false);

  const profileRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/90 bg-white/95 px-4 backdrop-blur-md transition-all sm:px-6">
      {/* Left: Brand & Sidebar Toggle */}
      <div className="flex items-center gap-3 sm:gap-4">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors focus:outline-none"
            title="Toggle Sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 text-white shadow-sm group-hover:scale-105 transition-transform">
            <Building2 className="h-5 w-5" />
          </div>
          <span className="font-extrabold text-black tracking-tight text-lg">
            HostelMatrix
          </span>
        </Link>
      </div>

      {/* Right: Notifications, User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Notification Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifPanel(!showNotifPanel)}
            className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
            title="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-xs">
                {unreadCount}
              </span>
            )}
          </button>

          <NotificationPanel
            isOpen={showNotifPanel}
            onClose={() => setShowNotifPanel(false)}
          />
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 rounded-xl p-1.5 text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none"
          >
            <img
              src={currentUser?.avatar || '/l-jithesh.jpg'}
              alt={currentUser?.name || 'User'}
              className="h-8 w-8 rounded-full object-cover border border-slate-200 shadow-2xs"
            />
            <div className="hidden md:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-tight">
                {currentUser?.name || 'User'}
              </p>
              <p className="text-[10px] text-slate-400 font-medium capitalize">
                {role === 'student' ? 'Student' : (role === 'warden' ? 'Warden' : 'Administrator')}
              </p>
            </div>
            <ChevronDown className="hidden md:block h-3.5 w-3.5 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50 animate-fade-in text-xs">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="font-bold text-slate-800">{currentUser?.name || 'User'}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={`inline-block h-2 w-2 rounded-full ${role === 'admin' ? 'bg-purple-500' : role === 'warden' ? 'bg-blue-500' : 'bg-teal-500'}`} />
                  <p className="text-[11px] font-semibold text-slate-500 capitalize">
                    {role === 'student' ? 'Student' : (role === 'warden' ? 'Warden' : 'Administrator')}
                  </p>
                </div>
              </div>

              <div className="p-1 space-y-0.5">
                {role === 'student' && (
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate('/student/profile');
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 transition-colors text-left"
                  >
                    <User className="h-4 w-4 text-slate-400" /> My Profile
                  </button>
                )}

                {role === 'warden' && (
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate('/warden/profile');
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 transition-colors text-left"
                  >
                    <User className="h-4 w-4 text-slate-400" /> Warden Profile
                  </button>
                )}

                {role === 'admin' && (
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate('/admin/profile');
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 transition-colors text-left"
                  >
                    <User className="h-4 w-4 text-slate-400" /> Admin Profile
                  </button>
                )}

                <div className="my-1 border-t border-slate-100 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-rose-600 hover:bg-rose-50 transition-colors font-medium text-left"
                  >
                    <LogOut className="h-4 w-4" /> Sign Out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
