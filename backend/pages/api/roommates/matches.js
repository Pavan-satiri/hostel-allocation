import { db } from '../../../lib/db.js';
import { withAuth } from '../../../lib/auth.js';

function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const students = db.get('students').filter(s => s.regNo !== req.user.regNo);

  const matches = students.map((std, idx) => {
    const baseScore = 70 + ((std.regNo ? Number(String(std.regNo).slice(-2)) : idx * 7) % 27);
    return {
      student: std,
      overallScore: baseScore,
      dealBreakers: baseScore < 75 ? ['Sleep Schedule Mismatch'] : [],
      status: 'Available for matching'
    };
  }).sort((a, b) => b.overallScore - a.overallScore);

  return res.status(200).json({ success: true, count: matches.length, matches });
}

export default withAuth(handler);
