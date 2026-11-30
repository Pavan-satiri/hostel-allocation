import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/applications - List applications
router.get('/', authenticate, (req, res) => {
  let applications = db.get('applications');

  // If student, filter to their own applications
  if (req.user.role === 'student') {
    applications = applications.filter(a => 
      a.regNo === req.user.regNo || 
      a.studentId === req.user.id || 
      a.studentEmail === req.user.email
    );
  }

  res.json({ success: true, count: applications.length, data: applications });
});

// POST /api/applications - Submit hostel application
router.post('/', authenticate, (req, res) => {
  const {
    hostelPreference,
    roomTypePreference,
    accessibilityNeeded = false,
    accessibilityReason = '',
    roommateConsent = false,
    requestedRoommateRegNo = '',
    academicYear = '2026-2027',
    semester = 'Odd'
  } = req.body;

  const student = db.find('students', s => s.regNo === req.user.regNo || s.id === req.user.id) || req.user;

  // Check for existing pending application
  const existing = db.find('applications', a => 
    (a.regNo === req.user.regNo || a.studentId === req.user.id) &&
    (a.status === 'Submitted' || a.status === 'Pending' || a.status === 'Draft Allocated')
  );

  if (existing) {
    return res.status(400).json({
      success: false,
      message: 'You already have an active application in review.',
      applicationId: existing.id
    });
  }

  const newApp = db.insert('applications', {
    studentId: req.user.id,
    studentName: req.user.name,
    regNo: req.user.regNo || student.regNo,
    rollNo: req.user.rollNo || student.rollNo,
    email: req.user.email,
    phone: req.user.phone || student.phone,
    course: student.course || student.branch || 'B.Tech CSE',
    cgpa: student.cgpa || 8.0,
    academicYear,
    semester,
    hostelPreference: hostelPreference || 'Hostel BS13',
    roomTypePreference: roomTypePreference || 'Double Non-AC',
    accessibilityNeeded: Boolean(accessibilityNeeded),
    accessibilityReason: accessibilityReason || '',
    roommateConsent: Boolean(roommateConsent),
    requestedRoommateRegNo: requestedRoommateRegNo || null,
    status: 'Submitted',
    submittedAt: new Date().toISOString()
  });

  db.logAudit({
    user: req.user,
    action: 'SUBMIT_APPLICATION',
    category: 'Application',
    details: `${req.user.name} submitted hostel application for ${academicYear} (${semester})`
  });

  res.status(201).json({
    success: true,
    message: 'Application submitted successfully. Awaiting policy validation & draft allocation.',
    data: newApp
  });
});

// PUT /api/applications/:id/review - Review/Approve/Reject (Warden/Admin)
router.put('/:id/review', authenticate, authorize('warden', 'admin'), (req, res) => {
  const { status, remarks, allocatedRoom } = req.body;

  const app = db.find('applications', a => a.id === req.params.id);
  if (!app) {
    return res.status(404).json({ success: false, message: 'Application not found' });
  }

  const updated = db.update('applications', app.id, {
    status: status || app.status,
    reviewRemarks: remarks || app.reviewRemarks,
    reviewedBy: req.user.name,
    reviewedAt: new Date().toISOString(),
    ...(allocatedRoom ? { draftRoom: allocatedRoom } : {})
  });

  db.logAudit({
    user: req.user,
    action: 'REVIEW_APPLICATION',
    category: 'Application',
    details: `Application ${app.id} reviewed with status: ${status}`
  });

  res.json({ success: true, message: `Application ${status}`, data: updated });
});

export default router;
