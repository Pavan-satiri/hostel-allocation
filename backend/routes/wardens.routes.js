import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// GET /api/wardens - List wardens
router.get('/', (req, res) => {
  const wardens = db.get('wardens');
  res.json({ success: true, count: wardens.length, data: wardens });
});

// GET /api/wardens/:id - Get warden profile
router.get('/:id', (req, res) => {
  const warden = db.find('wardens', w => w.id === req.params.id);
  if (!warden) {
    return res.status(404).json({ success: false, message: 'Warden not found' });
  }
  res.json({ success: true, data: warden });
});

export default router;
