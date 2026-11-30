import { db } from '../../../lib/db.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const questions = db.get('compatibilityQuestions');
  const categories = db.get('compatibilityCategories');
  return res.status(200).json({
    success: true,
    totalQuestions: questions.length,
    categories,
    questions
  });
}
