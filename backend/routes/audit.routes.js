import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/audit - List auditable decision logs (Admin & Warden only)
router.get('/', authenticate, authorize('admin', 'warden'), (req, res) => {
  const { category, action, limit = 100 } = req.query;
  let logs = db.get('auditLogs');

  if (category) {
    logs = logs.filter(l => (l.category || '').toLowerCase() === category.toLowerCase());
  }
  if (action) {
    logs = logs.filter(l => (l.action || '').toLowerCase().includes(action.toLowerCase()));
  }

  res.json({
    success: true,
    count: Math.min(logs.length, Number(limit)),
    total: logs.length,
    data: logs.slice(0, Number(limit))
  });
});

export default router;
