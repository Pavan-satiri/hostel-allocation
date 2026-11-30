import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method === 'GET') {
    let complaints = db.get('complaints');
    if (req.user.role === 'student') {
      complaints = complaints.filter(c => c.regNo === req.user.regNo || c.studentId === req.user.id);
    }
    return res.status(200).json({ success: true, count: complaints.length, data: complaints });
  }

  if (req.method === 'POST') {
    const { category, title, description, priority = 'Medium', room } = req.body;
    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required.' });
    }

    const student = db.find('students', s => s.regNo === req.user.regNo) || req.user;

    const newComplaint = db.insert('complaints', {
      ticketId: `TKT-${Math.floor(Math.random() * 89999 + 10000)}`,
      studentId: req.user.id,
      studentName: req.user.name,
      regNo: req.user.regNo || student.regNo,
      room: room || student.room || req.user.room || 'B-811',
      hostel: student.hostel || req.user.hostel || 'Hostel BS13',
      category: category || 'Carpentry / Furniture',
      title,
      description,
      priority,
      status: 'Open',
      assignedTo: 'Unassigned',
      createdAt: new Date().toISOString()
    });

    db.logAudit({
      user: req.user,
      action: 'LODGE_COMPLAINT',
      category: 'Maintenance',
      details: `${req.user.name} lodged complaint ${newComplaint.ticketId}: ${title}`
    });

    if (global.io) {
      global.io.emit('complaint_updated', newComplaint);
      global.io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Maintenance Complaint',
        message: `${newComplaint.title} in Room ${newComplaint.room}.`,
        type: 'warning',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(201).json({ success: true, message: 'Complaint registered', data: newComplaint });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}

export default withAuth(handler);
