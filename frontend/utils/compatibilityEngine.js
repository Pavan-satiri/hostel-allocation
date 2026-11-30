// src/utils/compatibilityEngine.js
// Policy-Driven Compatibility Engine comparing 35-question profiles
// Formula: Overall = (Personality * 0.20) + (Sleeping * 0.20) + (Cleanliness * 0.20)
//                   + (Social * 0.15) + (Communication * 0.15) + (Study * 0.10)

import { CATEGORIES, COMPATIBILITY_QUESTIONS } from '../data/compatibilityQuestions';

/**
 * Question-by-question similarity calculation rulebook.
 * Returns 100 (Strong match), 50 (Partial match), or 0 (Different/incompatible).
 */
export function calculateQuestionSimilarity(qId, ans1, ans2) {
  if (!ans1 || !ans2) return 0;

  // Exact identical match
  if (String(ans1).trim().toLowerCase() === String(ans2).trim().toLowerCase()) {
    return 100;
  }

  const a = String(ans1).trim();
  const b = String(ans2).trim();

  // Helper to check pair irrespective of order
  const isPair = (opt1, opt2) =>
    (a === opt1 && b === opt2) || (a === opt2 && b === opt1);

  switch (qId) {
    // Q1: Personality
    case 1:
      if (isPair('Introvert', 'Ambivert')) return 50;
      if (isPair('Extrovert', 'Ambivert')) return 50;
      return 0; // Introvert vs Extrovert

    // Q2: Free time
    case 2:
      if (isPair('Alone', 'Both')) return 50;
      if (isPair('With friends', 'Both')) return 50;
      return 0;

    // Q3: Stress preference
    case 3:
      if (isPair('Stay alone', 'Listen to music')) return 50;
      if (isPair('Talk to someone', 'Listen to music')) return 50;
      return 0; // Stay alone vs Talk to someone

    // Q4: Reaction to disagreement
    case 4:
      if (isPair('Discuss calmly', 'Avoid the conversation')) return 50;
      if (isPair('Get defensive', 'Avoid the conversation')) return 25;
      return 0;

    // Q5: Sharing personal belongings
    case 5:
      if (isPair('Yes', 'Sometimes')) return 50;
      if (isPair('No', 'Sometimes')) return 50;
      return 0; // Yes vs No

    // Q6: Sleep time
    case 6:
      if (isPair('Before 10 PM', '10 PM–12 AM')) return 50;
      if (isPair('10 PM–12 AM', 'After 12 AM')) return 50;
      return 0; // Early sleeper vs Late sleeper conflict

    // Q7: Wake up time
    case 7:
      if (isPair('Before 6 AM', '6 AM–8 AM')) return 50;
      if (isPair('6 AM–8 AM', 'After 8 AM')) return 50;
      return 0;

    // Q8: Sleep depth
    case 8:
      if (isPair('Light sleeper', 'Normal sleeper')) return 50;
      if (isPair('Heavy sleeper', 'Normal sleeper')) return 50;
      return 0; // Light sleeper disturbed by Heavy sleeper alarms

    // Q9: Study timing
    case 9:
      if (isPair('Night', 'Both')) return 50;
      if (isPair('Day', 'Both')) return 50;
      return 0;

    // Q10: Morning alarm
    case 10:
      if (isPair('Comfortable', 'Depends')) return 50;
      if (isPair('Disturbing', 'Depends')) return 50;
      return 0;

    // Q11: Cleaning frequency
    case 11:
      if (isPair('Daily', 'Weekly')) return 50;
      if (isPair('Weekly', 'Occasionally')) return 50;
      return 0; // Daily vs Occasionally

    // Q12: Belonging management
    case 12:
      if (isPair('Very organised', 'Moderately organised')) return 50;
      if (isPair('Moderately organised', 'Messy')) return 50;
      return 0; // Very organised vs Messy

    // Q13: Unwashed dishes/clothes
    case 13:
      if (isPair('Cannot tolerate', 'Depends')) return 50;
      if (isPair("Doesn't bother me much", 'Depends')) return 50;
      return 0;

    // Q14: Sharing cleaning
    case 14:
      if (isPair('Yes', 'Depends')) return 50;
      if (isPair('No', 'Depends')) return 50;
      return 0;

    // Q15: Room hygiene priority
    case 15:
      if (isPair('Very important', 'Moderately important')) return 50;
      if (isPair('Moderately important', 'Not a priority')) return 50;
      return 0;

    // Q16: Inviting friends
    case 16:
      if (isPair('Frequently', 'Occasionally')) return 50;
      if (isPair('Occasionally', 'Rarely')) return 50;
      return 0;

    // Q17: Roommate guests
    case 17:
      if (isPair('Yes', 'Only with prior permission')) return 50;
      if (isPair('No', 'Only with prior permission')) return 50;
      return 0;

    // Q18: Room atmosphere
    case 18:
      if (isPair('Quiet', 'Balanced')) return 50;
      if (isPair('Social', 'Balanced')) return 50;
      return 0;

    // Q19: Sharing food
    case 19:
      if (isPair('Always', 'Sometimes')) return 50;
      if (isPair('Prefer not to', 'Sometimes')) return 50;
      return 0;

    // Q20: Personal privacy
    case 20:
      if (isPair('Very important', 'Moderately important')) return 50;
      if (isPair('Moderately important', 'Not important')) return 50;
      return 0;

    // Q21: Annoyance handling
    case 21:
      if (isPair('Talk directly', 'Ignore it')) return 50;
      if (isPair('Ignore it', 'Complain to someone')) return 50;
      return 25;

    // Q22: Conflict resolution
    case 22:
      if (isPair('Calm discussion', 'Take some time before discussing')) return 50;
      if (isPair('Take some time before discussing', 'Avoid confrontation')) return 50;
      return 0;

    // Q23: Receiving feedback
    case 23:
      if (isPair('Yes', 'Sometimes')) return 50;
      if (isPair('No', 'Sometimes')) return 50;
      return 0;

    // Q24: Sleep disturbance response
    case 24:
      if (isPair('Discuss it', 'Adjust myself')) return 50;
      if (isPair('Discuss it', 'Escalate the issue')) return 25;
      if (isPair('Adjust myself', 'Escalate the issue')) return 25;
      return 0;

    // Q25: Mutual understanding
    case 25:
      if (isPair('Very important', 'Important')) return 50;
      return 0;

    // Q26: Study hours
    case 26:
      if (isPair('1–2 hours', '3–5 hours')) return 50;
      if (isPair('3–5 hours', 'More than 5 hours')) return 50;
      return 0;

    // Q27: Concentration environment
    case 27:
      if (isPair('Complete silence', 'Soft music')) return 50;
      if (isPair('Soft music', 'Background noise')) return 50;
      return 0;

    // Q28: Study companionship
    case 28:
      if (isPair('Alone', 'Both')) return 50;
      if (isPair('Together', 'Both')) return 50;
      return 0;

    // Q29: Physical activity
    case 29:
      if (isPair('Daily', 'Sometimes')) return 50;
      if (isPair('Sometimes', 'Rarely')) return 50;
      return 0;

    // Q30: Ideal hostel room
    case 30:
      if (isPair('Peaceful', 'Disciplined')) return 50;
      if (isPair('Peaceful', 'Balanced')) return 50;
      if (isPair('Disciplined', 'Balanced')) return 50;
      if (isPair('Friendly and social', 'Balanced')) return 50;
      return 0;

    default:
      return 0;
  }
}

/**
 * Result Category Mapping according to Specification:
 * 90–100%: Excellent Match (Very similar lifestyles)
 * 75–89%: Good Match (Strong compatibility)
 * 60–74%: Moderate Match (Some differences)
 * 40–59%: Low Match (Several lifestyle differences)
 * 0–39%: Poor Match (Significant differences)
 */
export function getResultTier(score) {
  if (score >= 90) {
    return {
      tier: 'Excellent Match',
      meaning: 'Very similar lifestyles with seamless habit alignment',
      color: 'text-emerald-700',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300'
    };
  }
  if (score >= 75) {
    return {
      tier: 'Good Match',
      meaning: 'Strong compatibility with minor negotiable differences',
      color: 'text-teal-700',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      badgeClass: 'bg-teal-100 text-teal-800 border-teal-300'
    };
  }
  if (score >= 60) {
    return {
      tier: 'Moderate Match',
      meaning: 'Some differences; requires mutual respect and communication',
      color: 'text-amber-700',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-300'
    };
  }
  if (score >= 40) {
    return {
      tier: 'Low Match',
      meaning: 'Several lifestyle differences; may require structured house rules',
      color: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      badgeClass: 'bg-orange-100 text-orange-800 border-orange-300'
    };
  }
  return {
    tier: 'Poor Match',
    meaning: 'Significant differences in daily routines and personal boundaries',
    color: 'text-rose-700',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-300'
  };
}

/**
 * Detect personality tendencies from Q1–Q5 answers.
 * (Clearly noted as tendencies, not scientific diagnoses).
 */
export function detectPersonalityTendency(answers) {
  if (!answers) return 'Ambiverted tendencies';

  const q1 = answers[1]; // Introvert / Extrovert / Ambivert
  const q2 = answers[2]; // Alone / With friends / Both
  const q3 = answers[3]; // Talk / Stay alone / Music

  let introCount = 0;
  let extroCount = 0;

  if (q1 === 'Introvert') introCount += 2;
  else if (q1 === 'Extrovert') extroCount += 2;

  if (q2 === 'Alone') introCount += 1;
  else if (q2 === 'With friends') extroCount += 1;

  if (q3 === 'Stay alone') introCount += 1;
  else if (q3 === 'Talk to someone') extroCount += 1;

  if (introCount >= 3) return 'Introverted tendencies';
  if (extroCount >= 3) return 'Extroverted tendencies';
  return 'Ambiverted tendencies';
}

/**
 * Compares two 35-question answer objects.
 * Returns overall compatibility, category breakdown, question-by-question match, and analysis.
 */
export function calculateCompatibility(answersA, answersB) {
  if (!answersA || !answersB) {
    return {
      overallScore: 0,
      resultTier: getResultTier(0),
      categoryScores: [],
      questionComparisons: []
    };
  }

  const categoryScores = [];
  const questionComparisons = [];
  let weightedSum = 0;

  CATEGORIES.forEach((cat) => {
    // Each category has 5 questions in order
    // cat_personality: 1..5
    // cat_sleeping: 6..10
    // cat_cleanliness: 11..15
    // cat_social: 16..20
    // cat_communication: 21..25
    // cat_study: 26..30
    const catQuestions = COMPATIBILITY_QUESTIONS.filter((q) => q.categoryId === cat.id);

    let catScoreSum = 0;
    catQuestions.forEach((q) => {
      const ansA = answersA[q.id];
      const ansB = answersB[q.id];
      const sim = calculateQuestionSimilarity(q.id, ansA, ansB);
      catScoreSum += sim;

      let matchStatus = 'Different';
      if (sim === 100) matchStatus = 'Strong Match';
      else if (sim === 50) matchStatus = 'Partial Match';

      questionComparisons.push({
        id: q.id,
        question: q.question,
        categoryId: cat.id,
        categoryName: cat.name,
        ansA: ansA || 'Not answered',
        ansB: ansB || 'Not answered',
        similarity: sim,
        matchStatus
      });
    });

    const avgCatScore = Math.round(catScoreSum / catQuestions.length);
    const weighted = parseFloat((avgCatScore * cat.weight).toFixed(2));
    weightedSum += weighted;

    categoryScores.push({
      id: cat.id,
      name: cat.name,
      percentageWeight: cat.percentage,
      weight: cat.weight,
      rawScore: avgCatScore,
      weightedScore: weighted
    });
  });

  const overallScore = Math.min(100, Math.max(0, Math.round(weightedSum)));
  const resultTier = getResultTier(overallScore);

  return {
    overallScore,
    resultTier,
    categoryScores,
    questionComparisons,
    personalityA: detectPersonalityTendency(answersA),
    personalityB: detectPersonalityTendency(answersB)
  };
}
