// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import ProtectedRoute from './components/ProtectedRoute';
import StudentLayout from './layouts/StudentLayout';
import WardenLayout from './layouts/WardenLayout';
import AdminLayout from './layouts/AdminLayout';

// Auth Pages
import Login from './pages/auth/Login';

// Student Portal Pages
import StudentDashboard from './pages/student/StudentDashboard';
import CompatibilityTest from './pages/student/CompatibilityTest';
import CompatibilityResult from './pages/student/CompatibilityResult';
import FindRoommate from './pages/student/FindRoommate';
import CompareRoommates from './pages/student/CompareRoommates';
import CompatibilityProfile from './pages/student/CompatibilityProfile';
import RoomAvailability from './pages/student/RoomAvailability';
import HostelApplication from './pages/student/HostelApplication';
import MyRoom from './pages/student/MyRoom';
import LeaveManagement from './pages/student/LeaveManagement';
import HostelLeaveSlip from './pages/student/HostelLeaveSlip';
import MutualRoomShifting from './pages/student/MutualRoomShifting';
import ComplaintsRepairs from './pages/student/ComplaintsRepairs';
import WardenInformation from './pages/student/WardenInformation';
import FeePayments from './pages/student/FeePayments';
import Announcements from './pages/student/Announcements';
import StudentProfile from './pages/student/StudentProfile';

// Warden Portal Pages
import WardenDashboard from './pages/warden/WardenDashboard';
import WardenStudents from './pages/warden/WardenStudents';
import WardenApplications from './pages/warden/WardenApplications';
import WardenAllocations from './pages/warden/WardenAllocations';
import WardenLeaveApprovals from './pages/warden/WardenLeaveApprovals';
import WardenRoomTransfers from './pages/warden/WardenRoomTransfers';
import WardenComplaints from './pages/warden/WardenComplaints';
import WardenVisitors from './pages/warden/WardenVisitors';
import WardenAnnouncements from './pages/warden/WardenAnnouncements';
import WardenReports from './pages/warden/WardenReports';
import WardenAudit from './pages/warden/WardenAudit';
import WardenProfile from './pages/warden/WardenProfile';

// Admin Portal Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import HostelManagement from './pages/admin/HostelManagement';
import BlockFloorManagement from './pages/admin/BlockFloorManagement';
import RoomInventory from './pages/admin/RoomInventory';
import StudentRegistry from './pages/admin/StudentRegistry';
import WardenManagement from './pages/admin/WardenManagement';
import PolicyEngine from './pages/admin/PolicyEngine';
import AllocationControls from './pages/admin/AllocationControls';
import AdminAuditLogs from './pages/admin/AdminAuditLogs';
import AdminReports from './pages/admin/AdminReports';
import SystemSettings from './pages/admin/SystemSettings';
import AdminProfile from './pages/admin/AdminProfile';

// Standard Placeholder for upcoming subpages
const PlaceholderPage = ({ title, role }) => (
  <div className="space-y-6">
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        This screen is configured for <strong className="capitalize text-teal-600">{role}</strong>. State and actions are live.
      </p>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            {/* Default redirect to login or dashboard */}
            <Route path="/" element={<Navigate to="/student/dashboard" replace />} />
            <Route path="/login" element={<Login />} />

            {/* Student Routes */}
            <Route
              path="/student"
              element={
                <ProtectedRoute allowedRoles={['student', 'warden', 'admin']}>
                  <StudentLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="compatibility-test" element={<CompatibilityTest />} />
              <Route path="compatibility-result" element={<CompatibilityResult />} />
              <Route path="find-roommate" element={<FindRoommate />} />
              <Route path="compare-roommates" element={<CompareRoommates />} />
              <Route path="compatibility-profile" element={<CompatibilityProfile />} />
              <Route path="roommate" element={<Navigate to="/student/find-roommate" replace />} />

              {/* Other student portal features */}
              <Route path="application" element={<HostelApplication />} />
              <Route path="rooms" element={<RoomAvailability />} />
              <Route path="my-room" element={<MyRoom />} />
              <Route path="leave" element={<LeaveManagement />} />
              <Route path="leave-slip" element={<HostelLeaveSlip />} />
              <Route path="transfer" element={<MutualRoomShifting />} />
              <Route path="complaints" element={<ComplaintsRepairs />} />
              <Route path="warden" element={<WardenInformation />} />
              <Route path="payments" element={<FeePayments />} />
              <Route path="announcements" element={<Announcements />} />
              <Route path="profile" element={<StudentProfile />} />
            </Route>

            {/* Warden Routes */}
            <Route
              path="/warden"
              element={
                <ProtectedRoute allowedRoles={['warden', 'admin']}>
                  <WardenLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<WardenDashboard />} />
              <Route path="students" element={<WardenStudents />} />
              <Route path="applications" element={<WardenApplications />} />
              <Route path="allocations" element={<WardenAllocations />} />
              <Route path="leave-approvals" element={<WardenLeaveApprovals />} />
              <Route path="room-transfers" element={<WardenRoomTransfers />} />
              <Route path="complaints" element={<WardenComplaints />} />
              <Route path="visitors" element={<WardenVisitors />} />
              <Route path="announcements" element={<WardenAnnouncements />} />
              <Route path="reports" element={<WardenReports />} />
              <Route path="audit" element={<WardenAudit />} />
              <Route path="profile" element={<WardenProfile />} />
            </Route>

            {/* Administrator Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="hostels" element={<HostelManagement />} />
              <Route path="blocks" element={<BlockFloorManagement />} />
              <Route path="rooms" element={<RoomInventory />} />
              <Route path="students" element={<StudentRegistry />} />
              <Route path="wardens" element={<WardenManagement />} />
              <Route path="policies" element={<PolicyEngine />} />
              <Route path="allocation" element={<AllocationControls />} />
              <Route path="audit" element={<AdminAuditLogs />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="settings" element={<SystemSettings />} />
              <Route path="profile" element={<AdminProfile />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/student/dashboard" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
