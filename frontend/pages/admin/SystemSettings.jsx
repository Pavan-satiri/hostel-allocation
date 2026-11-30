// src/pages/admin/SystemSettings.jsx
import React, { useState } from 'react';
import {
  Settings,
  Calendar,
  Lock,
  Save,
  RotateCcw,
  Bell,
  ShieldCheck,
  Server,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function SystemSettings() {
  const { policies, resetToFactoryDefaults, showToast } = useApp();

  const [settings, setSettings] = useState({
    academicTerm: 'Autumn 2026 – Spring 2027',
    applicationDeadline: '2026-11-30',
    roommateLockDeadline: '2026-11-30',
    wardenApprovalDeadline: '2026-12-05',
    finalPublishDate: '2026-12-07',
    maintenanceMode: false,
    autoLockAssessment: true,
    biometricSync: true,
    emailAlerts: true
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('System operational parameters updated successfully!', 'success');
  };

  return (
    <div className="space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matching light white card + teal badge + medium buttons) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Settings className="h-3 w-3 text-[#105d58]" />
            Administrator Console • Global System Configuration
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            System Settings &amp; Term Parameters
          </h1>
          <p className="text-xs text-slate-500">
            Configure academic intake timelines, automated gate lockouts, biometric synchronization, and notification webhooks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => {
              if (window.confirm('Reset all demo records back to baseline defaults?')) {
                resetToFactoryDefaults();
              }
            }}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-all shadow-2xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo Data</span>
          </button>
          <button
            onClick={handleSave}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Settings</span>
          </button>
        </div>
      </div>

      {/* ── Term Timelines ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 text-xs">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Academic Term Intake Timelines</h3>
          <p className="text-xs text-slate-500">Deadlines enforce automatic portal submission cut-offs</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Application Intake Deadline</label>
            <input
              type="date"
              value={settings.applicationDeadline}
              onChange={(e) => setSettings({ ...settings, applicationDeadline: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-2 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Roommate Request Lock</label>
            <input
              type="date"
              value={settings.roommateLockDeadline}
              onChange={(e) => setSettings({ ...settings, roommateLockDeadline: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-2 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Warden Verification Cut-Off</label>
            <input
              type="date"
              value={settings.wardenApprovalDeadline}
              onChange={(e) => setSettings({ ...settings, wardenApprovalDeadline: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-2 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700">Final List Publication</label>
            <input
              type="date"
              value={settings.finalPublishDate}
              onChange={(e) => setSettings({ ...settings, finalPublishDate: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-2 text-xs text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── Operational Toggles ── */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 text-xs">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Security &amp; Operational Toggles</h3>
          <p className="text-xs text-slate-500">Live feature flags across student and warden portals</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-slate-800 block">Biometric Turnstile Synchronization</span>
              <p className="text-[11px] text-slate-400">Syncs approved student leave passes with gate scanners</p>
            </div>
            <input
              type="checkbox"
              checked={settings.biometricSync}
              onChange={(e) => setSettings({ ...settings, biometricSync: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-slate-800 block">Auto-Lock Compatibility Assessment</span>
              <p className="text-[11px] text-slate-400">Prevents survey modifications after matching executes</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoLockAssessment}
              onChange={(e) => setSettings({ ...settings, autoLockAssessment: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-slate-800 block">Automated Email &amp; SMS Dispatch</span>
              <p className="text-[11px] text-slate-400">Sends instant status notifications on approvals and room keys</p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailAlerts}
              onChange={(e) => setSettings({ ...settings, emailAlerts: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-slate-800 block">Portal Maintenance Mode</span>
              <p className="text-[11px] text-slate-400">Blocks non-admin users during batch allocation cycles</p>
            </div>
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
