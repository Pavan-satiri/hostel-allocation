import { db } from '../../../../lib/db.js';
import { withAuth } from '../../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { id } = req.query;
  const { status, remarks, allocatedRoom } = req.body;

  const app = db.find('applications', a => a.id === id);
  if (!app) {
    return res.status(404).json({ success: false, message: 'Application not found' });
  }

  const updated = db.update('applications', app.id, {
    status: status || app.status,
    reviewRemarks: remarks || app.reviewRemarks,
    reviewedBy: req.user.name,
    reviewedAt: new Date().toISOString(),
    ...(allocatedRoom ? { draftRoom: allocatedRoom } : {})
  });

  db.logAudit({
    user: req.user,
    action: 'REVIEW_APPLICATION',
    category: 'Application',
    details: `Application ${app.id} reviewed with status: ${status}`
  });

  // Real-time broadcast to all tabs via Socket.io
  if (global.io) {
    global.io.emit('application_updated', updated);
    global.io.emit('realtime_notification', {
      id: `notif-${Date.now()}`,
      title: 'Application Status Updated',
      message: `Application for ${app.studentName || app.regNo} marked as ${status}.`,
      type: status === 'Approved' ? 'success' : 'warning',
      timestamp: new Date().toISOString()
    });
  }

  return res.status(200).json({ success: true, message: `Application ${status}`, data: updated });
}

export default withAuth(handler, ['warden', 'admin']);
