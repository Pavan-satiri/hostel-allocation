import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/hostels - List all hostels
router.get('/', (req, res) => {
  const hostels = db.get('hostels');
  res.json({ success: true, count: hostels.length, data: hostels });
});

// GET /api/hostels/:id - Get hostel details with its rooms
router.get('/:id', (req, res) => {
  const hostel = db.find('hostels', h => h.id === req.params.id || h.code === req.params.id);
  if (!hostel) {
    return res.status(404).json({ success: false, message: 'Hostel not found' });
  }

  const rooms = db.filter('rooms', r => r.hostelId === hostel.id || r.hostel === hostel.name || r.hostel === hostel.code);
  res.json({ success: true, data: { ...hostel, rooms } });
});

// POST /api/hostels - Create new hostel (Admin only)
router.post('/', authenticate, authorize('admin'), (req, res) => {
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
    user: req.user,
    action: 'CREATE_HOSTEL',
    category: 'Hostel Management',
    details: `Added new hostel: ${name} (${code})`
  });

  res.status(201).json({ success: true, message: 'Hostel created successfully', data: newHostel });
});

// PUT /api/hostels/:id - Update hostel (Admin only)
router.put('/:id', authenticate, authorize('admin'), (req, res) => {
  const updated = db.update('hostels', req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Hostel not found' });
  }

  db.logAudit({
    user: req.user,
    action: 'UPDATE_HOSTEL',
    category: 'Hostel Management',
    details: `Updated hostel details for ID: ${req.params.id}`
  });

  res.json({ success: true, message: 'Hostel updated', data: updated });
});

export default router;
