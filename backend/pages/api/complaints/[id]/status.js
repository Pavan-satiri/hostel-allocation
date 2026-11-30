import { db } from '../../../../lib/db.js';
import { withAuth } from '../../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { id } = req.query;
  const { status, assignedTo, resolutionNotes } = req.body;

  const complaint = db.find('complaints', c => c.id === id || c.ticketId === id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  const updated = db.update('complaints', complaint.id, {
    status: status || complaint.status,
    assignedTo: assignedTo || complaint.assignedTo,
    resolutionNotes: resolutionNotes || complaint.resolutionNotes,
    resolvedAt: status === 'Resolved' ? new Date().toISOString() : complaint.resolvedAt
  });

  db.logAudit({
    user: req.user,
    action: 'UPDATE_COMPLAINT',
    category: 'Maintenance',
    details: `Complaint ${complaint.ticketId} updated to status ${status}`
  });

  if (global.io) {
    global.io.emit('complaint_updated', updated);
    global.io.emit('realtime_notification', {
      id: `notif-${Date.now()}`,
      title: 'Complaint Status Updated',
      message: `Complaint #${complaint.ticketId} is now ${status}.`,
      type: 'info',
      timestamp: new Date().toISOString()
    });
  }

  return res.status(200).json({ success: true, message: 'Complaint status updated', data: updated });
}

export default withAuth(handler, ['warden', 'admin']);
