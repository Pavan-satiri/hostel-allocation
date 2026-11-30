import { db } from '../../../../lib/db.js';
import { verifyAuth } from '../../../../lib/auth.js';

export default function handler(req, res) {
  const { id } = req.query;

  if (req.method !== 'PUT') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const user = verifyAuth(req);
  if (!user || user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access required.' });
  }

  const updated = db.update('policies', id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Policy not found' });
  }

  db.logAudit({
    user,
    action: 'UPDATE_POLICY',
    category: 'Policy Engine',
    details: `Updated policy rule ${id}: ${JSON.stringify(req.body)}`
  });

  return res.status(200).json({ success: true, message: 'Policy updated successfully', data: updated });
}
