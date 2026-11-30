// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_STUDENTS } from '../data/students';
import { MOCK_USERS } from '../data/mockData';
import { apiClient } from '../api/client';

const AuthContext = createContext(null);

const STORAGE_KEY = 'hostelmatrix_auth_user';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
      return null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to sync auth to localStorage', e);
    }
  }, [currentUser]);

  // Strict RBAC Login with MongoDB API backend fallback
  const loginWithCredentials = async (identifier, password, selectedRole = 'student') => {
    const cleanId = String(identifier || '').trim();
    const cleanPwd = String(password || '').trim();

    if (!cleanPwd) {
      return { success: false, message: 'Password is required.' };
    }

    // 1. Try real MongoDB authentication endpoint
    try {
      const res = await apiClient.post('/api/auth/login', {
        identifier: cleanId,
        password: cleanPwd,
        roleHint: selectedRole
      });

      if (res && res.success && res.user) {
        const userObj = {
          ...res.user,
          role: res.user.role || selectedRole
        };
        setCurrentUser(userObj);
        return {
          success: true,
          user: userObj,
          isFirstTime: Boolean(res.isFirstTime)
        };
      }
    } catch (apiErr) {
      // If the backend returned an explicit error (e.g. 401 Invalid password, 404 User not found)
      const errMsg = apiErr.message || '';
      if (errMsg.toLowerCase().includes('password') || errMsg.toLowerCase().includes('not found') || errMsg.includes('401') || errMsg.includes('404')) {
        return {
          success: false,
          message: errMsg.replace(/^API error \d+:\s*/, '') || 'Invalid password. Please check your credentials.'
        };
      }
      console.warn('Backend unavailable, validating against local registry:', errMsg);
    }

    // 2. Strict Role and Password verification against local registry (when offline)
    const cleanLower = cleanId.toLowerCase();

    if (selectedRole === 'admin') {
      if (cleanLower === 'admin' || cleanLower === 'admin.hostels@lpu.in' || cleanLower.includes('admin')) {
        if (cleanPwd !== 'Admin@123' && cleanPwd !== 'admin123') {
          return { success: false, message: 'Invalid Administrator password.' };
        }
        const adminUser = { ...MOCK_USERS.admin, role: 'admin' };
        setCurrentUser(adminUser);
        return { success: true, user: adminUser, isFirstTime: false };
      }
      return { success: false, message: 'Invalid Admin credentials. Account not found.' };
    }

    if (selectedRole === 'warden') {
      const isKnownWarden = cleanLower === '4001' || cleanLower === 'warden' || cleanLower === 'warden.bs13@lpu.in';
      if (isKnownWarden) {
        const expectedWardenPwd = cleanLower === '4001' ? 'Warden@4001' : 'Warden@4001';
        if (cleanPwd !== expectedWardenPwd && cleanPwd !== 'warden123') {
          return { success: false, message: 'Invalid Warden password.' };
        }
        const wardenUser = { ...MOCK_USERS.warden, id: '4001', role: 'warden' };
        setCurrentUser(wardenUser);
        return { success: true, user: wardenUser, isFirstTime: false };
      }
      return { success: false, message: 'Invalid Warden credentials. Account not found.' };
    }

    if (selectedRole === 'student') {
      const match = DEMO_STUDENTS.find(
        (s) =>
          s.regNo === cleanId ||
          s.email.toLowerCase() === cleanLower ||
          s.rollNo === cleanId
      );

      if (match) {
        const expectedStudentPwd = `Student@${match.regNo}`;
        if (cleanPwd !== expectedStudentPwd && cleanPwd !== 'student123') {
          return { success: false, message: 'Invalid Student password.' };
        }
        const studentUser = {
          ...match,
          role: 'student'
        };
        setCurrentUser(studentUser);
        return {
          success: true,
          user: studentUser,
          isFirstTime: !match.testCompleted
        };
      }

      return { success: false, message: 'Invalid Student credentials. Account not found.' };
    }

    return { success: false, message: 'Invalid role or credentials.' };
  };

  const logout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  };

  const isAuthenticated = !!currentUser;
  const role = currentUser?.role || null;

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role,
        isAuthenticated,
        loginWithCredentials,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
