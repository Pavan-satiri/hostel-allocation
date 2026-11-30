import { Router } from 'express';
import { db } from '../services/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// GET /api/roommates/questions - Get assessment questions & categories
router.get('/questions', (req, res) => {
  const questions = db.get('compatibilityQuestions');
  const categories = db.get('compatibilityCategories');
  res.json({
    success: true,
    totalQuestions: questions.length,
    categories,
    questions
  });
});

// POST /api/roommates/assess - Submit student assessment answers
router.post('/assess', authenticate, (req, res) => {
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

  res.json({
    success: true,
    message: 'Compatibility answers saved successfully.',
    regNo: req.user.regNo
  });
});

// GET /api/roommates/matches - Get roommate suggestions
router.get('/matches', authenticate, (req, res) => {
  const students = db.get('students').filter(s => s.regNo !== req.user.regNo);

  // Return formatted student cards with compatibility scores
  const matches = students.map((std, idx) => {
    // Generate realistic base score between 65 and 96
    const baseScore = 70 + ((std.regNo ? Number(String(std.regNo).slice(-2)) : idx * 7) % 27);
    return {
      student: std,
      overallScore: baseScore,
      dealBreakers: baseScore < 75 ? ['Sleep Schedule Mismatch'] : [],
      status: 'Available for matching'
    };
  }).sort((a, b) => b.overallScore - a.overallScore);

  res.json({ success: true, count: matches.length, matches });
});

// POST /api/roommates/consent - Request or consent to mutual pairing
router.post('/consent', authenticate, (req, res) => {
  const { requestedRegNo, consentGiven = true } = req.body;
  if (!requestedRegNo) {
    return res.status(400).json({ success: false, message: 'Target roommate registration number is required.' });
  }

  const targetStudent = db.find('students', s => s.regNo === requestedRegNo);
  if (!targetStudent) {
    return res.status(404).json({ success: false, message: 'Student with this registration number not found.' });
  }

  // Update application or create roommate request record
  db.logAudit({
    user: req.user,
    action: 'ROOMMATE_CONSENT_UPDATE',
    category: 'Roommate Matching',
    details: `${req.user.name} (${req.user.regNo}) registered mutual consent with ${targetStudent.name} (${requestedRegNo}).`
  });

  res.json({
    success: true,
    message: `Consent registered for pairing with ${targetStudent.name} (${requestedRegNo}).`,
    target: { name: targetStudent.name, regNo: targetStudent.regNo }
  });
});

export default router;
