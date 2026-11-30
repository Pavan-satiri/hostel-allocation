import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/leaves - List leaves
router.get('/', authenticate, (req, res) => {
  let leaves = db.get('leaves');
  if (req.user.role === 'student') {
    leaves = leaves.filter(l => l.regNo === req.user.regNo || l.studentId === req.user.id);
  }
  res.json({ success: true, count: leaves.length, data: leaves });
});

// POST /api/leaves - Submit leave application
router.post('/', authenticate, (req, res) => {
  const { reason, fromDate, toDate, destination, emergencyContact, parentConsent = true } = req.body;
  if (!reason || !fromDate || !toDate) {
    return res.status(400).json({ success: false, message: 'Reason, fromDate, and toDate are required.' });
  }

  const student = db.find('students', s => s.regNo === req.user.regNo) || req.user;

  const newLeave = db.insert('leaves', {
    studentId: req.user.id,
    studentName: req.user.name,
    regNo: req.user.regNo || student.regNo,
    room: student.room || req.user.room || 'B-811',
    hostel: student.hostel || req.user.hostel || 'Hostel BS13',
    reason,
    fromDate,
    toDate,
    destination: destination || 'Home',
    emergencyContact: emergencyContact || student.parentPhone || '+91 98765 43210',
    parentConsent: Boolean(parentConsent),
    status: 'Pending',
    appliedOn: new Date().toISOString()
  });

  db.logAudit({
    user: req.user,
    action: 'SUBMIT_LEAVE_APPLICATION',
    category: 'Leave Management',
    details: `${req.user.name} applied for leave from ${fromDate} to ${toDate}`
  });

  res.status(201).json({ success: true, message: 'Leave request submitted', data: newLeave });
});

// PUT /api/leaves/:id/status - Warden approves or rejects leave
router.put('/:id/status', authenticate, authorize('warden', 'admin'), (req, res) => {
  const { status, remarks } = req.body;
  const leave = db.find('leaves', l => l.id === req.params.id);
  if (!leave) {
    return res.status(404).json({ success: false, message: 'Leave request not found' });
  }

  const updated = db.update('leaves', leave.id, {
    status: status || leave.status,
    remarks: remarks || leave.remarks,
    reviewedBy: req.user.name,
    reviewedAt: new Date().toISOString()
  });

  db.logAudit({
    user: req.user,
    action: 'REVIEW_LEAVE',
    category: 'Leave Management',
    details: `Leave application ${leave.id} marked as ${status} by ${req.user.name}`
  });

  res.json({ success: true, message: `Leave ${status}`, data: updated });
});

export default router;
