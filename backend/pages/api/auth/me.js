import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  res.status(200).json({
    success: true,
    user: req.user
  });
}

export default withAuth(handler);
