import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/announcements - Get announcements
router.get('/', (req, res) => {
  const announcements = db.get('announcements');
  res.json({ success: true, count: announcements.length, data: announcements });
});

// POST /api/announcements - Publish announcement (Warden/Admin)
router.post('/', authenticate, authorize('warden', 'admin'), (req, res) => {
  const { title, content, priority = 'Medium', category = 'Notice', targetHostel = 'All Hostels' } = req.body;
  if (!title || !content) {
    return res.status(400).json({ success: false, message: 'Title and content are required.' });
  }

  const newNotice = db.insert('announcements', {
    title,
    content,
    priority,
    category,
    targetHostel,
    author: req.user.name,
    authorRole: req.user.role,
    date: new Date().toISOString()
  });

  db.logAudit({
    user: req.user,
    action: 'POST_ANNOUNCEMENT',
    category: 'Announcements',
    details: `${req.user.name} published announcement: "${title}"`
  });

  res.status(201).json({ success: true, message: 'Announcement published', data: newNotice });
});

export default router;
