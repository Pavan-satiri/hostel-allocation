import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  const { id } = req.query;
  const student = db.find('students', s => 
    s.id === id || 
    String(s.regNo) === id || 
    String(s.rollNo) === id
  );

  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  if (req.method === 'GET') {
    return res.status(200).json({ success: true, data: student });
  }

  if (req.method === 'PUT') {
    if (req.user.role === 'student' && req.user.regNo !== student.regNo && req.user.id !== student.id) {
      return res.status(403).json({ success: false, message: 'Cannot update other students profile.' });
    }

    const updated = db.update('students', student.id, req.body);
    return res.status(200).json({ success: true, message: 'Student profile updated', data: updated });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}

export default withAuth(handler);
