import { db } from '../../../lib/db.js';
import { verifyAuth } from '../../../lib/auth.js';

export default function handler(req, res) {
  if (req.method === 'GET') {
    const hostels = db.get('hostels');
    return res.status(200).json({ success: true, count: hostels.length, data: hostels });
  }

  if (req.method === 'POST') {
    const user = verifyAuth(req);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admin access required.' });
    }

    const { name, code, type, totalRooms, totalBeds, wardenName, facilities } = req.body;
    if (!name || !code) {
      return res.status(400).json({ success: false, message: 'Name and code are required.' });
    }

    const newHostel = db.insert('hostels', {
      name,
      code,
      type: type || 'Boys',
      totalRooms: Number(totalRooms) || 50,
      totalBeds: Number(totalBeds) || 100,
      occupiedBeds: 0,
      wardenName: wardenName || 'Unassigned',
      facilities: facilities || ['Wi-Fi', '24/7 Power'],
      blocks: []
    });

    db.logAudit({
      user,
      action: 'CREATE_HOSTEL',
      category: 'Hostel Management',
      details: `Added new hostel: ${name} (${code})`
    });

    return res.status(201).json({ success: true, message: 'Hostel created', data: newHostel });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
