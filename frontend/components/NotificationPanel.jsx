// src/components/NotificationPanel.jsx
import React, { useRef, useEffect } from 'react';
import { Bell, CheckCheck, Trash2, Info, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function NotificationPanel({ isOpen, onClose }) {
  const { notifications, markNotificationRead, clearAllNotifications } = useApp();
  const panelRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-emerald-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-rose-500" />;
      default:
        return <Info className="h-4 w-4 text-teal-500" />;
    }
  };

  return (
    <div
      ref={panelRef}
      className="absolute right-0 top-12 z-50 w-80 sm:w-96 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl animate-fade-in"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-teal-600" />
          <h4 className="font-bold text-slate-800 text-sm">Notifications</h4>
          {unreadCount > 0 && (
            <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800">
              {unreadCount} new
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs">
          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="text-slate-400 hover:text-rose-600 transition-colors"
              title="Clear all"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
        {notifications.length > 0 ? (
          notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => markNotificationRead(item.id)}
              className={`p-3.5 transition-colors cursor-pointer hover:bg-slate-50 flex gap-3 ${
                !item.read ? 'bg-teal-50/20' : ''
              }`}
            >
              <div className="mt-0.5 shrink-0">{getTypeIcon(item.type)}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h5 className={`text-xs ${!item.read ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                    {item.title}
                  </h5>
                  <span className="flex items-center gap-1 text-[10px] text-slate-400 shrink-0">
                    <Clock className="h-2.5 w-2.5" /> {item.time}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {item.message}
                </p>
              </div>
              {!item.read && (
                <div className="shrink-0 self-center">
                  <span className="h-2 w-2 rounded-full bg-teal-500 block" />
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-xs text-slate-400">
            No notifications at this time
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-slate-100 bg-slate-50/50 p-2.5 text-center">
        <button
          onClick={onClose}
          className="text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors"
        >
          Close Panel
        </button>
      </div>
    </div>
  );
}
