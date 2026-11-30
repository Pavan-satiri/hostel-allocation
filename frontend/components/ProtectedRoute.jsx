// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, LogOut, ArrowLeft } from 'lucide-react';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-6 text-center animate-fade-in">
          <div className="h-14 w-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-rose-100">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Access Denied (RBAC)</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Your account role is <span className="font-bold text-slate-800 capitalize">"{role}"</span>. 
            This portal requires <span className="font-bold text-teal-600 capitalize">"{allowedRoles.join(' or ')}"</span> authorization.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={() => {
                if (role === 'admin') navigate('/admin/dashboard');
                else if (role === 'warden') navigate('/warden/dashboard');
                else navigate('/student/dashboard');
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go to My {role?.toUpperCase()} Dashboard</span>
            </button>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out & Login with Authorized Account</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
