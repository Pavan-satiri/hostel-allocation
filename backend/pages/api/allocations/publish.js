import { withAuth } from '../../../lib/auth.js';
import { AllocationEngine } from '../../../lib/allocationEngine.js';

function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const { allocationIds } = req.body;
    const result = AllocationEngine.publishAllocations({
      allocationIds,
      wardenUser: req.user
    });

    if (global.io) {
      global.io.emit('allocation_updated', { type: 'published', count: result.publishedCount });
      global.io.emit('room_updated', { type: 'published' });
      global.io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'Allocations Published',
        message: 'Hostel allocations have been officially published by the Warden Office!',
        type: 'success',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(200).json({
      success: true,
      message: `Successfully reviewed and published ${result.publishedCount} allocations.`,
      publishedCount: result.publishedCount
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

export default withAuth(handler, ['warden', 'admin']);
