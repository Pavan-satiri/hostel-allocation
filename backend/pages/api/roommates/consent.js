import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { requestedRegNo, consentGiven = true } = req.body;
  if (!requestedRegNo) {
    return res.status(400).json({ success: false, message: 'Target roommate registration number is required.' });
  }

  const targetStudent = db.find('students', s => s.regNo === requestedRegNo);
  if (!targetStudent) {
    return res.status(404).json({ success: false, message: 'Student with this registration number not found.' });
  }

  db.logAudit({
    user: req.user,
    action: 'ROOMMATE_CONSENT_UPDATE',
    category: 'Roommate Matching',
    details: `${req.user.name} (${req.user.regNo}) registered mutual consent with ${targetStudent.name} (${requestedRegNo}).`
  });

  return res.status(200).json({
    success: true,
    message: `Consent registered for pairing with ${targetStudent.name} (${requestedRegNo}).`,
    target: { name: targetStudent.name, regNo: targetStudent.regNo }
  });
}

export default withAuth(handler);
