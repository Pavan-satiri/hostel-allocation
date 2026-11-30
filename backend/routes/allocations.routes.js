import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { AllocationEngine } from '../services/allocationEngine.js';

const router = Router();

// GET /api/allocations - List allocations
router.get('/', authenticate, (req, res) => {
  const { status, hostelId, regNo } = req.query;
  let allocations = db.get('allocations');

  if (status) {
    allocations = allocations.filter(a => a.status.toLowerCase().includes(status.toLowerCase()));
  }
  if (hostelId) {
    allocations = allocations.filter(a => a.hostelId === hostelId || a.hostelName === hostelId);
  }
  if (regNo) {
    allocations = allocations.filter(a => a.regNo === regNo);
  }
  if (req.user.role === 'student') {
    allocations = allocations.filter(a => a.regNo === req.user.regNo);
  }

  res.json({ success: true, count: allocations.length, data: allocations });
});

// POST /api/allocations/generate-draft - Trigger automated allocation engine
router.post('/generate-draft', authenticate, authorize('warden', 'admin'), (req, res) => {
  try {
    const { academicYear, semester, hostelId } = req.body;

    const result = AllocationEngine.runAllocation({
      academicYear,
      semester,
      hostelId,
      initiatedBy: req.user
    });

    res.json({
      success: true,
      message: `Draft allocation complete. ${result.allocatedCount} allocated, ${result.ineligibleApplications} ineligible. Routed to Warden for review.`,
      summary: result
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/allocations/publish - Warden reviews and officially publishes draft allocations
router.post('/publish', authenticate, authorize('warden', 'admin'), (req, res) => {
  try {
    const { allocationIds } = req.body;
    const result = AllocationEngine.publishAllocations({
      allocationIds,
      wardenUser: req.user
    });

    res.json({
      success: true,
      message: `Successfully reviewed and published ${result.publishedCount} allocations.`,
      publishedCount: result.publishedCount
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
