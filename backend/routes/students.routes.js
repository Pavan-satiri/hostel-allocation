import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/students - List students
router.get('/', authenticate, (req, res) => {
  const { search, hostel, year, branch } = req.query;
  let students = db.get('students');

  if (search) {
    const q = search.toLowerCase();
    students = students.filter(s => 
      (s.name && s.name.toLowerCase().includes(q)) ||
      (s.regNo && String(s.regNo).includes(q)) ||
      (s.rollNo && String(s.rollNo).includes(q))
    );
  }
  if (hostel) {
    students = students.filter(s => (s.hostel || '').toLowerCase().includes(hostel.toLowerCase()));
  }
  if (year) {
    students = students.filter(s => String(s.year).includes(String(year)));
  }
  if (branch) {
    students = students.filter(s => (s.branch || s.course || '').toLowerCase().includes(branch.toLowerCase()));
  }

  res.json({ success: true, count: students.length, data: students });
});

// GET /api/students/:idOrRegNo - Get single student
router.get('/:idOrRegNo', authenticate, (req, res) => {
  const identifier = req.params.idOrRegNo;
  const student = db.find('students', s => 
    s.id === identifier || 
    String(s.regNo) === identifier || 
    String(s.rollNo) === identifier
  );

  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  res.json({ success: true, data: student });
});

// PUT /api/students/:idOrRegNo - Update student profile
router.put('/:idOrRegNo', authenticate, (req, res) => {
  const identifier = req.params.idOrRegNo;
  const student = db.find('students', s => 
    s.id === identifier || 
    String(s.regNo) === identifier || 
    String(s.rollNo) === identifier
  );

  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  // If student is updating themselves, ensure they can only update their own profile
  if (req.user.role === 'student' && req.user.regNo !== student.regNo && req.user.id !== student.id) {
    return res.status(403).json({ success: false, message: 'Cannot update other students profile.' });
  }

  const updated = db.update('students', student.id, req.body);
  res.json({ success: true, message: 'Student profile updated', data: updated });
});

export default router;
