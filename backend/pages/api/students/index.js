import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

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

  return res.status(200).json({ success: true, count: students.length, data: students });
}

export default withAuth(handler);
