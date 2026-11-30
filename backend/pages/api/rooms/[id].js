import { db } from '../../../lib/db.js';
import { verifyAuth } from '../../../lib/auth.js';

export default function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const room = db.find('rooms', r => r.id === id || r.roomNumber === id || r.room === id);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }
    return res.status(200).json({ success: true, data: room });
  }

  if (req.method === 'PUT') {
    const user = verifyAuth(req);
    if (!user || (user.role !== 'admin' && user.role !== 'warden')) {
      return res.status(403).json({ success: false, message: 'Warden or Admin privileges required.' });
    }

    const updated = db.update('rooms', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }
    return res.status(200).json({ success: true, message: 'Room updated', data: updated });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
