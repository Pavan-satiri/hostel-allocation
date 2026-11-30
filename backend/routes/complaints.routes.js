import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/complaints - List complaints
router.get('/', authenticate, (req, res) => {
  let complaints = db.get('complaints');
  if (req.user.role === 'student') {
    complaints = complaints.filter(c => c.regNo === req.user.regNo || c.studentId === req.user.id);
  }
  res.json({ success: true, count: complaints.length, data: complaints });
});

// POST /api/complaints - Lodge new maintenance/hostel complaint
router.post('/', authenticate, (req, res) => {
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

  res.status(201).json({ success: true, message: 'Complaint registered', data: newComplaint });
});

// PUT /api/complaints/:id/status - Warden/Admin updates complaint status
router.put('/:id/status', authenticate, authorize('warden', 'admin'), (req, res) => {
  const { status, assignedTo, resolutionNotes } = req.body;
  const complaint = db.find('complaints', c => c.id === req.params.id || c.ticketId === req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  const updated = db.update('complaints', complaint.id, {
    status: status || complaint.status,
    assignedTo: assignedTo || complaint.assignedTo,
    resolutionNotes: resolutionNotes || complaint.resolutionNotes,
    resolvedAt: status === 'Resolved' ? new Date().toISOString() : complaint.resolvedAt
  });

  db.logAudit({
    user: req.user,
    action: 'UPDATE_COMPLAINT',
    category: 'Maintenance',
    details: `Complaint ${complaint.ticketId} updated to status ${status}`
  });

  res.json({ success: true, message: 'Complaint status updated', data: updated });
});

export default router;
