// src/context/AppContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_HOSTELS,
  INITIAL_ROOMS,
  INITIAL_APPLICATIONS,
  INITIAL_ROOMMATE_SUGGESTIONS,
  INITIAL_LEAVES,
  INITIAL_ROOM_TRANSFERS,
  INITIAL_COMPLAINTS,
  INITIAL_PAYMENTS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_VISITORS,
  INITIAL_POLICIES,
  INITIAL_AUDIT_LOGS,
  INITIAL_WARDENS,
  MAINTENANCE_TECHNICIANS,
  EMERGENCY_HELPLINES,
  INITIAL_APPOINTMENTS
} from '../data/mockData';
import { DEMO_STUDENTS, getStudentByRegNo } from '../data/students';
import { BASELINE_STUDENT_ANSWERS } from '../data/compatibilityMockAnswers';
import { calculateCompatibility, detectPersonalityTendency } from '../utils/compatibilityEngine';
import { generateCompatibilityReport } from '../utils/compatibilityReport';
import { socket, emitRealtimeSync } from '../utils/socket';

const AppContext = createContext(null);

const STORAGE_PREFIX = 'hostelmatrix_';

const loadStorage = (key, fallback) => {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn(`Error loading ${key} from localStorage:`, e);
    return fallback;
  }
};

const saveStorage = (key, value) => {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Error saving ${key} to localStorage:`, e);
  }
};

export const AppProvider = ({ children }) => {
  // Core Entities State
  const [hostels, setHostels] = useState(() => loadStorage('hostels', INITIAL_HOSTELS));
  const [rooms, setRooms] = useState(() => loadStorage('rooms', INITIAL_ROOMS));
  const [students, setStudents] = useState(() => loadStorage('students_demo', DEMO_STUDENTS));
  const [applications, setApplications] = useState(() => loadStorage('applications', INITIAL_APPLICATIONS));
  const [leaves, setLeaves] = useState(() => loadStorage('leaves', INITIAL_LEAVES));
  const [roomTransfers, setRoomTransfers] = useState(() => loadStorage('roomTransfers', INITIAL_ROOM_TRANSFERS));
  const [complaints, setComplaints] = useState(() => loadStorage('complaints', INITIAL_COMPLAINTS));
  const [payments, setPayments] = useState(() => loadStorage('payments', INITIAL_PAYMENTS));
  const [announcements, setAnnouncements] = useState(() => loadStorage('announcements', INITIAL_ANNOUNCEMENTS));
  const [visitors, setVisitors] = useState(() => loadStorage('visitors', INITIAL_VISITORS));
  const [policies, setPolicies] = useState(() => loadStorage('policies', INITIAL_POLICIES));
  const [auditLogs, setAuditLogs] = useState(() => loadStorage('auditLogs', INITIAL_AUDIT_LOGS));
  const [wardens, setWardens] = useState(() => loadStorage('wardens', INITIAL_WARDENS));
  const [appointments, setAppointments] = useState(() => loadStorage('appointments', INITIAL_APPOINTMENTS));

  // 35-Question Assessment Answers & History Storage per student
  const [studentAnswersMap, setStudentAnswersMap] = useState(() =>
    loadStorage('student_answers_map', BASELINE_STUDENT_ANSWERS)
  );

  const [studentHistoriesMap, setStudentHistoriesMap] = useState(() =>
    loadStorage('student_histories_map', {
      '12400001': [
        {
          timestamp: 'Nov 15, 2026',
          personalityTendency: 'Introverted tendencies',
          score: 92
        }
      ],
      '12400002': [
        {
          timestamp: 'Nov 16, 2026',
          personalityTendency: 'Ambiverted tendencies',
          score: 88
        }
      ]
    })
  );

  // Dynamic Notifications & Toast Alerts
  const [notifications, setNotifications] = useState(() => [
    {
      id: 'notif-1',
      title: 'Compatibility Engine Updated',
      message: 'New 35-question personality assessment is now active for all student residents.',
      time: 'Just now',
      read: false,
      type: 'info'
    },
    {
      id: 'notif-2',
      title: 'Allocation Cycle Initiated',
      message: 'Spring 2027 draft batch allocation running with policy priority rules.',
      time: '1 hour ago',
      read: false,
      type: 'info'
    }
  ]);

  const [toasts, setToasts] = useState([]);

  // Auto-sync to localStorage
  useEffect(() => saveStorage('hostels', hostels), [hostels]);
  useEffect(() => saveStorage('rooms', rooms), [rooms]);
  useEffect(() => saveStorage('students_demo', students), [students]);
  useEffect(() => saveStorage('applications', applications), [applications]);
  useEffect(() => saveStorage('leaves', leaves), [leaves]);
  useEffect(() => saveStorage('roomTransfers', roomTransfers), [roomTransfers]);
  useEffect(() => saveStorage('complaints', complaints), [complaints]);
  useEffect(() => saveStorage('payments', payments), [payments]);
  useEffect(() => saveStorage('announcements', announcements), [announcements]);
  useEffect(() => saveStorage('visitors', visitors), [visitors]);
  useEffect(() => saveStorage('policies', policies), [policies]);
  useEffect(() => saveStorage('auditLogs', auditLogs), [auditLogs]);
  useEffect(() => saveStorage('wardens', wardens), [wardens]);
  useEffect(() => saveStorage('appointments', appointments), [appointments]);
  useEffect(() => saveStorage('student_answers_map', studentAnswersMap), [studentAnswersMap]);
  useEffect(() => saveStorage('student_histories_map', studentHistoriesMap), [studentHistoriesMap]);

  // Real-time synchronization across browser tabs via Socket.io
  useEffect(() => {
    if (!socket) return;

    const handleApplicationUpdated = (app) => {
      if (!app || !app.id) return;
      setApplications(prev => {
        const idx = prev.findIndex(a => a.id === app.id);
        if (idx !== -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], ...app };
          return next;
        }
        return [app, ...prev];
      });
    };

    const handleLeaveUpdated = (leave) => {
      if (!leave || !leave.id) return;
      setLeaves(prev => {
        const idx = prev.findIndex(l => l.id === leave.id);
        if (idx !== -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], ...leave };
          return next;
        }
        return [leave, ...prev];
      });
    };

    const handleComplaintUpdated = (complaint) => {
      if (!complaint) return;
      setComplaints(prev => {
        const idx = prev.findIndex(c => c.id === complaint.id || (complaint.ticketId && c.ticketId === complaint.ticketId));
        if (idx !== -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], ...complaint };
          return next;
        }
        return [complaint, ...prev];
      });
    };

    const handleAnnouncementUpdated = (notice) => {
      if (!notice || !notice.title) return;
      setAnnouncements(prev => {
        if (prev.some(a => a.id === notice.id || (a.title === notice.title && a.date === notice.date))) return prev;
        return [notice, ...prev];
      });
    };

    const handleRealtimeNotification = (notif) => {
      if (!notif) return;
      showToast(notif.message || notif.title, notif.type || 'info');
      setNotifications(prev => [
        {
          id: notif.id || `notif-${Date.now()}`,
          title: notif.title || 'Notification',
          message: notif.message || '',
          time: 'Just now',
          read: false,
          type: notif.type || 'info'
        },
        ...prev
      ]);
    };

    socket.on('application_updated', handleApplicationUpdated);
    socket.on('leave_updated', handleLeaveUpdated);
    socket.on('complaint_updated', handleComplaintUpdated);
    socket.on('announcement_updated', handleAnnouncementUpdated);
    socket.on('realtime_notification', handleRealtimeNotification);

    // Cross-tab storage listener for immediate tab-to-tab synchronization
    const handleStorageChange = (e) => {
      if (e.key && e.key.startsWith(STORAGE_PREFIX) && e.newValue) {
        const key = e.key.replace(STORAGE_PREFIX, '');
        try {
          const val = JSON.parse(e.newValue);
          if (key === 'applications') setApplications(val);
          if (key === 'leaves') setLeaves(val);
          if (key === 'complaints') setComplaints(val);
          if (key === 'announcements') setAnnouncements(val);
          if (key === 'rooms') setRooms(val);
        } catch (err) {}
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      socket.off('application_updated', handleApplicationUpdated);
      socket.off('leave_updated', handleLeaveUpdated);
      socket.off('complaint_updated', handleComplaintUpdated);
      socket.off('announcement_updated', handleAnnouncementUpdated);
      socket.off('realtime_notification', handleRealtimeNotification);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Toast System
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString();
    const newToast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Helper to append audit logs
  const addAuditLog = (action, target, previousStatus, updatedStatus, reason, user = 'Current User', role = 'System') => {
    const newLog = {
      id: 'aud-' + Date.now(),
      timestamp: new Date().toLocaleString(),
      user,
      role,
      action,
      target,
      previousStatus,
      updatedStatus,
      reason
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // --- 35-Question Assessment Handlers ---
  const getStudentAnswers = (regNo) => {
    return studentAnswersMap[String(regNo)] || BASELINE_STUDENT_ANSWERS[String(regNo)] || {};
  };

  const getStudentHistory = (regNo) => {
    return studentHistoriesMap[String(regNo)] || [];
  };

  const saveStudentAssessment = (regNo, answers, isFinal = true) => {
    const sReg = String(regNo);

    // Update answers
    setStudentAnswersMap((prev) => ({
      ...prev,
      [sReg]: answers
    }));

    if (isFinal) {
      // Mark student test as completed
      setStudents((prev) =>
        prev.map((s) =>
          s.regNo === sReg
            ? {
                ...s,
                testCompleted: true,
                lastAssessmentDate: new Date().toISOString().split('T')[0],
                personalityType: detectPersonalityTendency(answers)
              }
            : s
        )
      );

      // Record in test history
      const newAttempt = {
        timestamp: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        personalityTendency: detectPersonalityTendency(answers),
        answersCount: Object.keys(answers).length
      };

      setStudentHistoriesMap((prev) => ({
        ...prev,
        [sReg]: [newAttempt, ...(prev[sReg] || [])]
      }));

      addAuditLog(
        'Compatibility Assessment Completed',
        `Student Reg No: ${sReg}`,
        'Pending/Previous',
        'Submitted (35/35 Questions)',
        'Full lifestyle assessment recorded',
        sReg,
        'Student'
      );
    }
  };

  // Helper to generate full comparison report between any two students
  const getComparisonReport = (regNoA, regNoB) => {
    const sA = getStudentByRegNo(regNoA) || students.find((s) => s.regNo === String(regNoA));
    const sB = getStudentByRegNo(regNoB) || students.find((s) => s.regNo === String(regNoB));
    const ansA = getStudentAnswers(regNoA);
    const ansB = getStudentAnswers(regNoB);

    return generateCompatibilityReport(sA, sB, ansA, ansB);
  };

  // Returns Top 3 Roommate Matches for a given student
  const getTopRoommateMatches = (regNo) => {
    const currentStudent = students.find((s) => s.regNo === String(regNo)) || DEMO_STUDENTS[1];
    const myAnswers = getStudentAnswers(regNo);

    // Eligible candidates (same gender / hostel compatibility policy)
    const candidates = students.filter(
      (s) => s.regNo !== String(regNo) && s.gender === currentStudent.gender
    );

    const scored = candidates.map((cand) => {
      const candAnswers = getStudentAnswers(cand.regNo);
      const rep = generateCompatibilityReport(currentStudent, cand, myAnswers, candAnswers);

      return {
        student: cand,
        report: rep,
        score: rep.overallScore
      };
    });

    // Sort descending by overall score
    scored.sort((a, b) => b.score - a.score);

    // Return top 3
    return scored.slice(0, 3);
  };

  // --- Student Actions ---
  const submitApplication = (appData) => {
    const newApp = {
      id: 'app-' + (100 + applications.length + 1),
      studentId: appData.studentId || 'std-12400002',
      studentName: appData.studentName || 'L Jithesh',
      rollNo: appData.rollNo || '12400002',
      department: appData.department || 'CSE',
      year: appData.year || '2nd Year',
      cgpa: Number(appData.cgpa || 8.84),
      distanceFromHomeKm: Number(appData.distanceFromHomeKm || 650),
      preferredHostelId: appData.preferredHostelId || 'hostel-1',
      preferredHostelName: appData.preferredHostelName || 'Hostel BS13',
      preferredBlock: appData.preferredBlock || 'Block B',
      preferredFloor: Number(appData.preferredFloor || 8),
      preferredRoomType: appData.preferredRoomType || 'Double',
      sharingPreference: appData.sharingPreference || 'Double Sharing',
      acPreference: appData.acPreference || 'AC Room Required',
      pwdOrSpecialNeed: !!appData.pwdOrSpecialNeed,
      specialRemarks: appData.specialRemarks || '',
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'Submitted',
      allocatedRoom: null,
      priorityScore: 85.0,
      wardenRemarks: 'Application received and placed in verification queue.'
    };
    setApplications((prev) => [newApp, ...prev]);
    emitRealtimeSync('application_submitted', newApp);
    showToast('Hostel application submitted successfully! ID: ' + newApp.id, 'success');
    return newApp;
  };

  const updateApplication = (id, updatedFields) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updatedFields } : app))
    );
    showToast('Application updated successfully', 'success');
  };

  const sendRoommateRequest = (targetRegNo) => {
    addAuditLog('Roommate Request Sent', `Candidate Reg: ${targetRegNo}`, 'None', 'Pending Consent', 'Advisory mutual roommate request', 'Current Student', 'Student');
    showToast('Roommate request sent! Consent is mutual and advisory.', 'info');
  };

  // --- Mutual Room Shifting ---
  const submitRoomTransfer = (transferData) => {
    const newTransfer = {
      id: 'trf-' + (300 + roomTransfers.length + 1),
      initiatorStudentId: transferData.initiatorStudentId || 'std-12400002',
      initiatorName: transferData.initiatorName || 'L Jithesh',
      initiatorRollNo: transferData.initiatorRollNo || '12400002',
      initiatorCurrentRoom: transferData.initiatorCurrentRoom || 'B-811',
      initiatorCurrentHostel: transferData.initiatorCurrentHostel || 'Hostel BS13',
      partnerStudentId: transferData.partnerStudentId || 'std-12400004',
      partnerName: transferData.partnerName || 'Arjun Kapoor',
      partnerRollNo: transferData.partnerRollNo || '12400004',
      partnerCurrentRoom: transferData.partnerCurrentRoom || 'B-102',
      partnerCurrentHostel: transferData.partnerCurrentHostel || 'Hostel BS13',
      reason: transferData.reason || 'Mutual shifting request for academic proximity.',
      mutualConsentStatus: 'Pending',
      policyValidation: {
        passed: true,
        checks: [
          { rule: 'Same Hostel Gender Policy', status: 'Passed' },
          { rule: 'Room Rent Fee Parity', status: 'Passed (No fee discrepancy)' },
          { rule: 'Minimum 1 Semester Tenure Completed', status: 'Passed' },
          { rule: 'No Outstanding Disciplinary Actions', status: 'Passed' }
        ]
      },
      wardenApprovalStatus: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0],
      wardenRemarks: 'Awaiting mutual student consent before warden inspection.'
    };

    setRoomTransfers((prev) => [newTransfer, ...prev]);
    addAuditLog('Room Shift Initiated', `Swap Partner: ${newTransfer.partnerName}`, 'None', 'Pending Consent', newTransfer.reason, 'Current Student', 'Student');
    showToast('Mutual room swap request submitted! Sent to swap partner for consent.', 'success');
    return newTransfer;
  };

  const respondToTransfer = (transferId, status) => {
    setRoomTransfers((prev) =>
      prev.map((t) =>
        t.id === transferId
          ? {
              ...t,
              mutualConsentStatus: status,
              wardenRemarks: status === 'Accepted'
                ? 'Mutual consent verified. Forwarded to Warden committee for final allocation.'
                : 'Declined by peer student.'
            }
          : t
      )
    );
    showToast(`Mutual swap consent ${status.toLowerCase()}!`, status === 'Accepted' ? 'success' : 'info');
  };

  const cancelRoomTransfer = (transferId) => {
    setRoomTransfers((prev) => prev.filter((t) => t.id !== transferId));
    showToast('Room swap request cancelled.', 'info');
  };

  // --- Leave Management ---
  const applyLeave = (leaveData) => {
    const newLeave = {
      id: 'leave-' + (200 + leaves.length + 1),
      studentId: 'std-12400002',
      studentName: 'L Jithesh',
      rollNo: '12400002',
      hostelName: 'Hostel BS13',
      roomNumber: 'B-811',
      leaveType: leaveData.leaveType,
      departureDate: leaveData.departureDate,
      departureTime: leaveData.departureTime || '10:00 AM',
      returnDate: leaveData.returnDate,
      returnTime: leaveData.returnTime || '08:00 PM',
      reason: leaveData.reason,
      destination: leaveData.destination || 'Home Town',
      emergencyContact: leaveData.emergencyContact || '+91 98112 11002',
      status: 'Pending',
      appliedAt: new Date().toLocaleString(),
      approvedBy: null,
      remarks: 'Awaiting Warden verification'
    };
    setLeaves((prev) => [newLeave, ...prev]);
    emitRealtimeSync('leave_applied', newLeave);
    showToast('Leave request submitted to Warden Office.', 'success');
    return newLeave;
  };

  const cancelLeave = (leaveId) => {
    setLeaves((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, status: 'Cancelled' } : l))
    );
    showToast('Leave request cancelled.', 'info');
  };

  const updateLeaveStatus = (leaveId, status, remarks = '') => {
    setLeaves((prev) =>
      prev.map((l) =>
        l.id === leaveId
          ? { ...l, status, remarks: remarks || l.remarks, approvedBy: status === 'Approved' ? 'Dr. Rajesh Kumar (Warden)' : null }
          : l
      )
    );
    emitRealtimeSync('leave_status_updated', { id: leaveId, status, remarks, studentName: 'Student' });
    showToast(`Leave request ${status.toLowerCase()}!`, status === 'Approved' ? 'success' : 'warning');
  };

  // --- Complaints Management ---
  const submitComplaint = (complaintData) => {
    const nowStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newComplaint = {
      id: 'cmp-' + (400 + complaints.length + 1),
      studentId: complaintData.studentId || 'std-12400002',
      studentName: complaintData.studentName || 'L Jithesh',
      rollNo: complaintData.rollNo || '12400002',
      hostelName: complaintData.hostelName || 'Hostel BS13',
      roomNumber: complaintData.roomNumber || 'B-811',
      specificLocation: complaintData.specificLocation || 'General Room Area',
      category: complaintData.category || 'Electrical',
      priority: complaintData.priority || 'Medium',
      title: complaintData.title,
      description: complaintData.description,
      photoUrl: complaintData.photoUrl || null,
      preferredSlot: complaintData.preferredSlot || 'Morning (09:00 AM - 12:00 PM)',
      entryConsentWithGuard: complaintData.entryConsentWithGuard !== undefined ? complaintData.entryConsentWithGuard : true,
      status: 'Submitted',
      assignedStaff: 'Unassigned',
      assignedStaffContact: null,
      createdAt: nowStr,
      updatedAt: nowStr,
      updates: [
        {
          timestamp: nowStr,
          author: `${complaintData.studentName || 'L Jithesh'} (Resident)`,
          note: 'Complaint logged into maintenance queue.'
        }
      ]
    };
    setComplaints((prev) => [newComplaint, ...prev]);
    emitRealtimeSync('complaint_lodged', newComplaint);
    addAuditLog('Maintenance Complaint Raised', `Ticket #${newComplaint.id} (${newComplaint.category})`, 'None', 'Submitted', newComplaint.title, newComplaint.studentName, 'Student');
    showToast('Maintenance ticket created! ID: ' + newComplaint.id, 'success');
    return newComplaint;
  };

  const updateComplaintStatus = (complaintId, status, assignedStaff, note, assignedStaffContact = null) => {
    const nowStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === complaintId) {
          const updatedHistory = [...(c.updates || [])];
          if (note) {
            updatedHistory.push({
              timestamp: nowStr,
              author: 'Warden Office',
              note: note
            });
          }
          return {
            ...c,
            status,
            assignedStaff: assignedStaff !== undefined ? assignedStaff : c.assignedStaff,
            assignedStaffContact: assignedStaffContact !== undefined ? assignedStaffContact : c.assignedStaffContact,
            updatedAt: nowStr,
            updates: updatedHistory
          };
        }
        return c;
      })
    );
    emitRealtimeSync('complaint_status_updated', { id: complaintId, ticketId: complaintId, status, note });
    addAuditLog('Complaint Status Updated', `Ticket #${complaintId}`, 'Active', status, note || `Status changed to ${status}`, 'Dr. Rajesh Kumar', 'Warden');
    showToast(`Complaint #${complaintId} status updated to ${status}`, 'info');
  };

  const addComplaintRating = (complaintId, rating, feedback) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, rating, feedback } : c))
    );
    showToast('Thank you for rating this maintenance resolution!', 'success');
  };

  const cancelComplaint = (complaintId) => {
    setComplaints((prev) => prev.filter((c) => c.id !== complaintId));
    showToast(`Ticket #${complaintId} has been cancelled.`, 'info');
  };

  const addComplaintFollowupNote = (complaintId, author, note) => {
    const nowStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === complaintId) {
          return {
            ...c,
            updatedAt: nowStr,
            updates: [...(c.updates || []), { timestamp: nowStr, author, note }]
          };
        }
        return c;
      })
    );
    showToast('Follow-up comment posted to ticket.', 'success');
  };

  // --- Warden Directory & Appointments ---
  const updateWardenProfile = (wardenId, updatedFields) => {
    setWardens((prev) =>
      prev.map((w) => (w.id === wardenId ? { ...w, ...updatedFields } : w))
    );
    addAuditLog('Warden Profile Updated', `Warden ID: ${wardenId}`, 'Active', 'Updated', 'Administrative details modified', 'Admin', 'Admin');
    showToast('Warden profile updated successfully!', 'success');
  };

  const bookWardenAppointment = (appointmentData) => {
    const newApt = {
      id: 'apt-' + (100 + appointments.length + 1),
      studentId: appointmentData.studentId || 'std-12400002',
      studentName: appointmentData.studentName || 'L Jithesh',
      rollNo: appointmentData.rollNo || '12400002',
      wardenId: appointmentData.wardenId || 'wrd-1',
      wardenName: appointmentData.wardenName || 'Dr. Rajesh Kumar',
      hostelName: appointmentData.hostelName || 'Hostel BS13',
      date: appointmentData.date,
      timeSlot: appointmentData.timeSlot,
      purpose: appointmentData.purpose,
      status: 'Confirmed',
      meetingLocation: appointmentData.meetingLocation || 'Warden Office, Block B, Room G-02',
      studentNotes: appointmentData.studentNotes || '',
      wardenRemarks: 'Slot confirmed. Please carry university ID card.'
    };
    setAppointments((prev) => [newApt, ...prev]);
    showToast(`Appointment booked with ${newApt.wardenName} for ${newApt.date} (${newApt.timeSlot})!`, 'success');
    return newApt;
  };

  const cancelWardenAppointment = (appointmentId) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status: 'Cancelled' } : a))
    );
    showToast('Appointment cancelled.', 'info');
  };

  // --- Warden Operational Actions ---
  const updateApplicationStatus = (appId, status, allocatedRoom = null, remarks = '') => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              status,
              allocatedRoom: allocatedRoom || a.allocatedRoom,
              wardenRemarks: remarks || a.wardenRemarks
            }
          : a
      )
    );
    emitRealtimeSync('application_reviewed', { id: appId, appId, status, allocatedRoom, remarks });
    addAuditLog('Application Verified', `App #${appId}`, 'Submitted', status, remarks || `Marked as ${status}`, 'Dr. Rajesh Kumar', 'Warden');
    showToast(`Application #${appId} updated to ${status}!`, status === 'Approved' ? 'success' : 'info');
  };

  const updateRoomTransferStatus = (transferId, status, remarks = '') => {
    setRoomTransfers((prev) =>
      prev.map((t) =>
        t.id === transferId
          ? {
              ...t,
              wardenApprovalStatus: status,
              wardenRemarks: remarks || t.wardenRemarks
            }
          : t
      )
    );
    addAuditLog('Room Transfer Reviewed', `Transfer #${transferId}`, 'Pending', status, remarks || `Warden status ${status}`, 'Dr. Rajesh Kumar', 'Warden');
    showToast(`Room transfer ${status.toLowerCase()}!`, status === 'Approved' ? 'success' : 'info');
  };

  const checkInVisitor = (visData) => {
    const newVisitor = {
      id: 'vis-' + (700 + visitors.length + 1),
      visitorName: visData.visitorName,
      contactNumber: visData.contactNumber,
      relation: visData.relation || 'Parent',
      studentName: visData.studentName || 'L Jithesh',
      rollNo: visData.rollNo || '12400002',
      hostelName: visData.hostelName || 'Hostel BS13',
      roomNumber: visData.roomNumber || 'B-811',
      purpose: visData.purpose || 'Personal visit',
      idProofType: visData.idProofType || 'Aadhaar Card',
      idProofNumber: visData.idProofNumber || 'XXXX-XXXX-8921',
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      checkInDate: new Date().toISOString().split('T')[0],
      checkOutTime: null,
      status: 'Checked In',
      gatePassNumber: 'VIS-PASS-' + Math.floor(1000 + Math.random() * 9000),
      wardenApproval: 'Granted by Duty Caretaker'
    };
    setVisitors((prev) => [newVisitor, ...prev]);
    addAuditLog('Visitor Checked In', `Pass #${newVisitor.gatePassNumber} (${newVisitor.visitorName})`, 'None', 'Checked In', `Visiting ${newVisitor.studentName}`, 'Dr. Rajesh Kumar', 'Warden');
    showToast(`Visitor pass created for ${newVisitor.visitorName}!`, 'success');
    return newVisitor;
  };

  const checkOutVisitor = (visitorId) => {
    setVisitors((prev) =>
      prev.map((v) =>
        v.id === visitorId
          ? {
              ...v,
              status: 'Checked Out',
              checkOutTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          : v
      )
    );
    showToast('Visitor pass marked Checked Out.', 'info');
  };

  const createAnnouncement = (annData) => {
    const newAnn = {
      id: 'ann-' + (600 + announcements.length + 1),
      title: annData.title,
      category: annData.category || 'Notice',
      targetHostel: annData.targetHostel || 'Hostel BS13',
      date: new Date().toISOString().split('T')[0],
      author: 'Dr. Rajesh Kumar (Chief Warden)',
      pinned: !!annData.pinned,
      content: annData.content
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    emitRealtimeSync('announcement_posted', newAnn);
    addAuditLog('Announcement Published', `Notice #${newAnn.id} (${newAnn.title})`, 'Draft', 'Published', 'Broadcast to hostel residents', 'Dr. Rajesh Kumar', 'Warden');
    showToast('Hostel announcement broadcasted to residents!', 'success');
    return newAnn;
  };

  // --- Payments ---
  const simulatePayment = (invoiceId) => {
    const txnId = 'TXN' + Math.floor(100000000000 + Math.random() * 900000000000);
    setPayments((prev) =>
      prev.map((p) =>
        p.id === invoiceId
          ? {
              ...p,
              status: 'Paid',
              paidAmount: p.totalAmount,
              pendingAmount: 0,
              paymentDate: new Date().toISOString().split('T')[0],
              paymentMethod: 'UPI Simulated Gateway (Instant)',
              transactionId: txnId
            }
          : p
      )
    );
    showToast(`Payment successful! Transaction ID: ${txnId}`, 'success');
  };

  // --- Student Enrollment with 7-digit UID based on joining year ---
  const addStudent = async (studentData) => {
    const year = Number(studentData.joiningYear) || new Date().getFullYear();
    const prefix = `1${String(year).slice(-2)}`;
    
    // Generate 7-digit UID
    const existingUids = students.map((s) => String(s.regNo));
    let uid = '';
    do {
      uid = `${prefix}${Math.floor(1000 + Math.random() * 9000)}`;
    } while (existingUids.includes(uid));

    const defaultPassword = studentData.password || `Student@${uid}`;

    const newStudent = {
      id: `std-${uid}`,
      regNo: uid,
      rollNo: uid,
      name: studentData.name,
      email: studentData.email || `student.${uid}@university.edu`,
      department: studentData.department || 'Computer Science & Engineering',
      year: `${year - 2022 || 1}st Year`,
      joiningYear: year,
      room: studentData.room || 'Unallocated',
      hostelName: studentData.hostelName || 'Hostel BS13',
      phone: studentData.phone || '+91 98765 00000',
      password: defaultPassword,
      cgpa: Number(studentData.cgpa || 8.0),
      testCompleted: false
    };

    let savedStudent = newStudent;
    let savedUid = uid;
    let savedPassword = defaultPassword;

    try {
      const res = await apiClient.post('/api/students', newStudent);
      if (res && res.student) {
        savedStudent = res.student;
        savedUid = res.uid || res.student.regNo || uid;
        savedPassword = res.password || defaultPassword;
      }
    } catch (e) {
      console.warn('API enrollment notice:', e.message);
    }

    setStudents((prev) => [savedStudent, ...prev.filter((s) => String(s.regNo) !== String(savedUid))]);
    addAuditLog(
      'Student Registered',
      `Student UID: ${savedUid} (${savedStudent.name})`,
      'None',
      'Active',
      `Assigned 7-digit UID starting with ${prefix} for joining year ${year}`,
      'Administrator',
      'admin'
    );
    showToast(`Student enrolled! UID: ${savedUid} (Password: ${savedPassword})`, 'success');
    return { uid: savedUid, password: savedPassword, student: savedStudent };
  };

  // --- Warden Appointment with 4-digit UID ---
  const addWarden = async (wardenData) => {
    const existingUids = wardens.map((w) => String(w.id));
    let uid = '';
    do {
      uid = String(Math.floor(1000 + Math.random() * 9000));
    } while (existingUids.includes(uid));

    const defaultPassword = wardenData.password || `Warden@${uid}`;

    const newWarden = {
      id: uid,
      name: wardenData.name,
      designation: wardenData.designation || 'Assistant Warden',
      department: wardenData.department || 'Student Welfare & Discipline',
      assignedHostelName: wardenData.assignedHostelName || 'Hostel BS13',
      phone: wardenData.phone || '+91 98765 43200',
      emergencyPhone: wardenData.emergencyPhone || '+91 98765 43299',
      email: wardenData.email || `warden.${uid}@university.edu`,
      password: defaultPassword,
      status: 'Available in Office',
      officeLocation: wardenData.officeLocation || 'Block B, Ground Floor, Room G-02',
      officeHours: wardenData.officeHours || '4:00 PM - 7:00 PM (Mon-Fri)'
    };

    try {
      await apiClient.post('/api/wardens', newWarden);
    } catch (e) {
      console.warn('API warden creation notice:', e.message);
    }

    setWardens((prev) => [newWarden, ...prev]);
    addAuditLog(
      'Warden Appointed',
      `Warden UID: ${uid} (${newWarden.name})`,
      'None',
      'Appointed',
      `Assigned 4-digit UID: ${uid}`,
      'Administrator',
      'admin'
    );
    showToast(`Warden created! UID: ${uid} (Password: ${defaultPassword})`, 'success');
    return { uid, password: defaultPassword, warden: newWarden };
  };

  // --- Change Password for Student or Warden ---
  const changeUserPassword = async (uid, newPassword, role = 'student') => {
    try {
      await apiClient.post('/api/auth/change-password', {
        uid,
        role,
        newPassword
      });
    } catch (e) {
      console.warn('API password change notice:', e.message);
    }

    if (role === 'warden') {
      setWardens((prev) =>
        prev.map((w) =>
          String(w.id) === String(uid) || w.email === uid
            ? { ...w, password: newPassword }
            : w
        )
      );
    } else {
      setStudents((prev) =>
        prev.map((s) =>
          String(s.regNo) === String(uid) || s.email === uid
            ? { ...s, password: newPassword }
            : s
        )
      );
    }

    showToast('Password changed successfully!', 'success');
    return { success: true };
  };

  // --- Reset All Demo Data ---
  const resetToFactoryDefaults = () => {
    localStorage.clear();
    setHostels(INITIAL_HOSTELS);
    setRooms(INITIAL_ROOMS);
    setStudents(DEMO_STUDENTS);
    setStudentAnswersMap(BASELINE_STUDENT_ANSWERS);
    setStudentHistoriesMap({});
    setApplications(INITIAL_APPLICATIONS);
    setLeaves(INITIAL_LEAVES);
    setRoomTransfers(INITIAL_ROOM_TRANSFERS);
    setComplaints(INITIAL_COMPLAINTS);
    setWardens(INITIAL_WARDENS);
    setAppointments(INITIAL_APPOINTMENTS);
    setPayments(INITIAL_PAYMENTS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setVisitors(INITIAL_VISITORS);
    setPolicies(INITIAL_POLICIES);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    showToast('All demo records reset to factory baseline!', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        hostels,
        rooms,
        students,
        applications,
        leaves,
        roomTransfers,
        complaints,
        wardens,
        appointments,
        technicians: MAINTENANCE_TECHNICIANS,
        emergencyHelplines: EMERGENCY_HELPLINES,
        payments,
        announcements,
        visitors,
        policies,
        auditLogs,
        notifications,
        toasts,

        // 35-Question Assessment Functions
        getStudentAnswers,
        getStudentHistory,
        saveStudentAssessment,
        getTopRoommateMatches,
        getComparisonReport,

        // Toast
        showToast,
        removeToast,
        markNotificationRead: (id) =>
          setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
          ),
        clearAllNotifications: () => setNotifications([]),

        // Actions
        submitApplication,
        updateApplication,
        updateApplicationStatus,
        sendRoommateRequest,
        submitRoomTransfer,
        respondToTransfer,
        cancelRoomTransfer,
        updateRoomTransferStatus,
        applyLeave,
        cancelLeave,
        updateLeaveStatus,
        submitComplaint,
        updateComplaintStatus,
        addComplaintRating,
        cancelComplaint,
        addComplaintFollowupNote,
        checkInVisitor,
        checkOutVisitor,
        createAnnouncement,
        addStudent,
        addWarden,
        changeUserPassword,
        updateWardenProfile,
        bookWardenAppointment,
        cancelWardenAppointment,
        simulatePayment,
        resetToFactoryDefaults
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
