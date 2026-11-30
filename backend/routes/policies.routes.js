import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// GET /api/policies - List policies
router.get('/', (req, res) => {
  const policies = db.get('policies');
  res.json({ success: true, count: policies.length, data: policies });
});

// PUT /api/policies/:id - Update policy parameter (Admin only)
router.put('/:id', authenticate, authorize('admin'), (req, res) => {
  const updated = db.update('policies', req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Policy not found' });
  }

  db.logAudit({
    user: req.user,
    action: 'UPDATE_POLICY',
    category: 'Policy Engine',
    details: `Updated policy rule ${req.params.id}: ${JSON.stringify(req.body)}`
  });

  res.json({ success: true, message: 'Policy updated successfully', data: updated });
});

export default router;
