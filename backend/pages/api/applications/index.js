import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method === 'GET') {
    let applications = db.get('applications');
    if (req.user.role === 'student') {
      applications = applications.filter(a => 
        a.regNo === req.user.regNo || 
        a.studentId === req.user.id || 
        a.studentEmail === req.user.email
      );
    }
    return res.status(200).json({ success: true, count: applications.length, data: applications });
  }

  if (req.method === 'POST') {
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

    // Real-time broadcast to all tabs via Socket.io
    if (global.io) {
      global.io.emit('application_updated', newApp);
      global.io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Hostel Application',
        message: `${req.user.name} submitted an application.`,
        type: 'info',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully. Awaiting policy validation & draft allocation.',
      data: newApp
    });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}

export default withAuth(handler);
