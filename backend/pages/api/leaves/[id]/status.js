import { db } from '../../../../lib/db.js';
import { withAuth } from '../../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { id } = req.query;
  const { status, remarks } = req.body;

  const leave = db.find('leaves', l => l.id === id);
  if (!leave) {
    return res.status(404).json({ success: false, message: 'Leave request not found' });
  }

  const updated = db.update('leaves', leave.id, {
    status: status || leave.status,
    remarks: remarks || leave.remarks,
    reviewedBy: req.user.name,
    reviewedAt: new Date().toISOString()
  });

  db.logAudit({
    user: req.user,
    action: 'REVIEW_LEAVE',
    category: 'Leave Management',
    details: `Leave application ${leave.id} marked as ${status} by ${req.user.name}`
  });

  if (global.io) {
    global.io.emit('leave_updated', updated);
    global.io.emit('realtime_notification', {
      id: `notif-${Date.now()}`,
      title: 'Leave Request Status',
      message: `Leave for ${leave.studentName} was ${status}.`,
      type: status === 'Approved' ? 'success' : 'error',
      timestamp: new Date().toISOString()
    });
  }

  return res.status(200).json({ success: true, message: `Leave ${status}`, data: updated });
}

export default withAuth(handler, ['warden', 'admin']);
