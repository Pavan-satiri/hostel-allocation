import { db } from '../../../lib/db.js';
import { verifyAuth } from '../../../lib/auth.js';

export default function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const hostel = db.find('hostels', h => h.id === id || h.code === id);
    if (!hostel) {
      return res.status(404).json({ success: false, message: 'Hostel not found' });
    }
    const rooms = db.filter('rooms', r => r.hostelId === hostel.id || r.hostel === hostel.name || r.hostel === hostel.code);
    return res.status(200).json({ success: true, data: { ...hostel, rooms } });
  }

  if (req.method === 'PUT') {
    const user = verifyAuth(req);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admin access required.' });
    }

    const updated = db.update('hostels', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Hostel not found' });
    }

    db.logAudit({
      user,
      action: 'UPDATE_HOSTEL',
      category: 'Hostel Management',
      details: `Updated hostel details for ID: ${id}`
    });

    return res.status(200).json({ success: true, message: 'Hostel updated', data: updated });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
