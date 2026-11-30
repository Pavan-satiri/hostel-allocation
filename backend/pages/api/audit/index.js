import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { category, action, limit = 100 } = req.query;
  let logs = db.get('auditLogs');

  if (category) {
    logs = logs.filter(l => (l.category || '').toLowerCase() === category.toLowerCase());
  }
  if (action) {
    logs = logs.filter(l => (l.action || '').toLowerCase().includes(action.toLowerCase()));
  }

  return res.status(200).json({
    success: true,
    count: Math.min(logs.length, Number(limit)),
    total: logs.length,
    data: logs.slice(0, Number(limit))
  });
}

export default withAuth(handler, ['admin', 'warden']);
