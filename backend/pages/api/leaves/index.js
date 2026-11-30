import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method === 'GET') {
    let leaves = db.get('leaves');
    if (req.user.role === 'student') {
      leaves = leaves.filter(l => l.regNo === req.user.regNo || l.studentId === req.user.id);
    }
    return res.status(200).json({ success: true, count: leaves.length, data: leaves });
  }

  if (req.method === 'POST') {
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

    if (global.io) {
      global.io.emit('leave_updated', newLeave);
      global.io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Leave Request',
        message: `${req.user.name} applied for leave to ${destination || 'Home'}.`,
        type: 'info',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(201).json({ success: true, message: 'Leave request submitted', data: newLeave });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}

export default withAuth(handler);
