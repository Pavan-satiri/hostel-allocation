import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { answers } = req.body;
  if (!answers || typeof answers !== 'object') {
    return res.status(400).json({ success: false, message: 'Valid answers object required.' });
  }

  const assessments = db.get('studentAssessments') || {};
  assessments[req.user.regNo] = {
    answers,
    submittedAt: new Date().toISOString()
  };
  db.set('studentAssessments', assessments);

  return res.status(200).json({
    success: true,
    message: 'Compatibility answers saved successfully.',
    regNo: req.user.regNo
  });
}

export default withAuth(handler);
