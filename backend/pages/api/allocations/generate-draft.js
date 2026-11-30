import { withAuth } from '../../../lib/auth.js';
import { AllocationEngine } from '../../../lib/allocationEngine.js';

function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const { academicYear, semester, hostelId } = req.body;
    const result = AllocationEngine.runAllocation({
      academicYear,
      semester,
      hostelId,
      initiatedBy: req.user
    });

    return res.status(200).json({
      success: true,
      message: `Draft allocation complete. ${result.allocatedCount} allocated, ${result.ineligibleApplications} ineligible. Routed to Warden for review.`,
      summary: result
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

export default withAuth(handler, ['warden', 'admin']);
