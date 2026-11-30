import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/rooms - List all rooms with filtering
router.get('/', (req, res) => {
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

  res.json({ success: true, count: rooms.length, data: rooms });
});

// GET /api/rooms/:id - Get single room
router.get('/:id', (req, res) => {
  const room = db.find('rooms', r => r.id === req.params.id || r.roomNumber === req.params.id || r.room === req.params.id);
  if (!room) {
    return res.status(404).json({ success: false, message: 'Room not found' });
  }
  res.json({ success: true, data: room });
});

// POST /api/rooms - Add room (Admin/Warden)
router.post('/', authenticate, authorize('admin', 'warden'), (req, res) => {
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
    user: req.user,
    action: 'ADD_ROOM',
    category: 'Inventory',
    details: `Added Room ${roomNumber} in ${hostel}`
  });

  res.status(201).json({ success: true, message: 'Room added', data: newRoom });
});

// PUT /api/rooms/:id - Update room
router.put('/:id', authenticate, authorize('admin', 'warden'), (req, res) => {
  const updated = db.update('rooms', req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Room not found' });
  }

  res.json({ success: true, message: 'Room updated', data: updated });
});

export default router;
