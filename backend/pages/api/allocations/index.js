import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { status, hostelId, regNo } = req.query;
  let allocations = db.get('allocations');

  if (status) {
    allocations = allocations.filter(a => a.status.toLowerCase().includes(status.toLowerCase()));
  }
  if (hostelId) {
    allocations = allocations.filter(a => a.hostelId === hostelId || a.hostelName === hostelId);
  }
  if (regNo) {
    allocations = allocations.filter(a => a.regNo === regNo);
  }
  if (req.user.role === 'student') {
    allocations = allocations.filter(a => a.regNo === req.user.regNo);
  }

  return res.status(200).json({ success: true, count: allocations.length, data: allocations });
}

export default withAuth(handler);
