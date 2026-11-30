import { db } from '../../../lib/db.js';
import { verifyAuth } from '../../../lib/auth.js';

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { hostel, block, floor, availableOnly, type } = req.query;
    let rooms = db.get('rooms');

    if (hostel) {
      rooms = rooms.filter(r => (r.hostel || '').toLowerCase().includes(hostel.toLowerCase()));
    }
    if (block) {
      rooms = rooms.filter(r => (r.block || '').toLowerCase() === block.toLowerCase());
    }
    if (floor !== undefined) {
      rooms = rooms.filter(r => String(r.floor) === String(floor));
    }
    if (type) {
      rooms = rooms.filter(r => (r.type || '').toLowerCase().includes(type.toLowerCase()));
    }
    if (availableOnly === 'true') {
      rooms = rooms.filter(r => ((r.capacity || 2) - (r.occupiedBeds || 0)) > 0);
    }

    return res.status(200).json({ success: true, count: rooms.length, data: rooms });
  }

  if (req.method === 'POST') {
    const user = verifyAuth(req);
    if (!user || (user.role !== 'admin' && user.role !== 'warden')) {
      return res.status(403).json({ success: false, message: 'Warden or Admin privileges required.' });
    }

    const { roomNumber, hostel, block, floor, capacity = 2, type = 'Double Non-AC', fee = 48000 } = req.body;
    if (!roomNumber || !hostel) {
      return res.status(400).json({ success: false, message: 'Room number and hostel are required.' });
    }

    const newRoom = db.insert('rooms', {
      roomNumber,
      room: roomNumber,
      hostel,
      block: block || 'Block A',
      floor: Number(floor) || 1,
      capacity: Number(capacity) || 2,
      occupiedBeds: 0,
      type,
      fee: Number(fee),
      status: 'Available',
      amenities: ['Bed', 'Study Table', 'Cupboard', 'Chair']
    });

    db.logAudit({
      user,
      action: 'ADD_ROOM',
      category: 'Inventory',
      details: `Added Room ${roomNumber} in ${hostel}`
    });

    return res.status(201).json({ success: true, message: 'Room added', data: newRoom });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
