import { db } from '../../../lib/db.js';
import { verifyAuth } from '../../../lib/auth.js';

export default function handler(req, res) {
  if (req.method === 'GET') {
    const announcements = db.get('announcements');
    return res.status(200).json({ success: true, count: announcements.length, data: announcements });
  }

  if (req.method === 'POST') {
    const user = verifyAuth(req);
    if (!user || (user.role !== 'admin' && user.role !== 'warden')) {
      return res.status(403).json({ success: false, message: 'Warden or Admin privileges required.' });
    }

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
      author: user.name,
      authorRole: user.role,
      date: new Date().toISOString()
    });

    db.logAudit({
      user,
      action: 'POST_ANNOUNCEMENT',
      category: 'Announcements',
      details: `${user.name} published announcement: "${title}"`
    });

    if (global.io) {
      global.io.emit('announcement_updated', newNotice);
      global.io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Circular / Notice',
        message: title,
        type: 'info',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(201).json({ success: true, message: 'Announcement published', data: newNotice });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
