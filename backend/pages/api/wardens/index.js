import { db } from '../../../lib/db.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const wardens = db.get('wardens');
  return res.status(200).json({ success: true, count: wardens.length, data: wardens });
}
