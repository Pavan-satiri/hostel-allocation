// src/pages/auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Building2,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { loginWithCredentials } = useAuth();
  const navigate = useNavigate();

  // Role-Based Access Control Selection
  const [selectedRole, setSelectedRole] = useState('student'); // 'student' | 'warden' | 'admin'
  const [identifier, setIdentifier] = useState('12400002');
  const [password, setPassword] = useState('student123');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleTabChange = (role) => {
    setSelectedRole(role);
    setError('');
    if (role === 'admin') {
      setIdentifier('admin.hostels@lpu.in');
      setPassword('admin123');
    } else if (role === 'warden') {
      setIdentifier('warden.bs13@lpu.in');
      setPassword('warden123');
    } else {
      setIdentifier('12400002');
      setPassword('student123');
    }
  };

  const handleFormLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await loginWithCredentials(identifier, password, selectedRole);
      if (res && res.success) {
        if (res.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (res.user.role === 'warden') {
          navigate('/warden/dashboard');
        } else {
          if (res.isFirstTime) {
            navigate('/student/compatibility-test');
          } else {
            navigate('/student/dashboard');
          }
        }
      } else {
        setError(res?.message || 'Access Denied: Invalid credentials for selected role.');
      }
    } catch (err) {
      setError('Login error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-teal-600 to-cyan-500 text-white shadow-md">
            <Building2 className="h-6 w-6" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-black">
            HostelMatrix
          </span>
        </Link>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-lg">
        <div className="bg-white py-8 px-6 shadow-xl rounded-3xl border border-slate-200/80 sm:px-10 space-y-6">

          {/* RBAC Role Selector Tabs */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Login Role (RBAC)
            </label>
            <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => handleRoleTabChange('student')}
                className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
                  selectedRole === 'student'
                    ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                <span>Student</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleTabChange('warden')}
                className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
                  selectedRole === 'warden'
                    ? 'bg-white text-blue-700 shadow-sm border border-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserCheck className="h-4 w-4" />
                <span>Warden</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleTabChange('admin')}
                className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
                  selectedRole === 'admin'
                    ? 'bg-white text-purple-700 shadow-sm border border-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Admin</span>
              </button>
            </div>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleFormLogin} className="space-y-4">
            {error && (
              <div className="rounded-xl bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                {selectedRole === 'student'
                  ? 'Student Reg No / Email'
                  : selectedRole === 'warden'
                  ? 'Warden Staff ID / Email'
                  : 'Administrator Email'}
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    selectedRole === 'student'
                      ? 'e.g. 12400002 or student@university.edu'
                      : selectedRole === 'warden'
                      ? 'e.g. warden.bs13@lpu.in'
                      : 'e.g. admin.hostels@lpu.in'
                  }
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition-colors shadow-sm ${
                selectedRole === 'admin'
                  ? 'bg-purple-600 hover:bg-purple-700'
                  : selectedRole === 'warden'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-teal-600 hover:bg-teal-700'
              }`}
            >
              <span>{isLoading ? 'Authenticating...' : `Sign In as ${selectedRole.toUpperCase()}`}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
