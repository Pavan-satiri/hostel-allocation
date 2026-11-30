// src/utils/compatibilityReport.js
// Generates dynamic, personalized AI-style reports comparing any two student profiles
// Powered by transparent algorithmic heuristics based on actual question comparisons.

import { calculateCompatibility } from './compatibilityEngine';
import { detectDealBreakers } from './dealBreakerDetector';

export function generateCompatibilityReport(studentA, studentB, answersA, answersB) {
  const result = calculateCompatibility(answersA, answersB);
  const dealBreakers = detectDealBreakers(answersA, answersB);

  const sharedStrengths = [];
  const potentialDifferences = [];
  const discussionTopics = [];

  // Extract shared strengths from Q1-Q30
  if (answersA[11] === answersB[11] && answersA[11] === 'Daily') {
    sharedStrengths.push('Both maintain proactive daily room cleaning standards.');
  } else if (answersA[12] === answersB[12] && answersA[12] === 'Very organised') {
    sharedStrengths.push('Both students keep personal belongings neatly structured and organized.');
  }

  if (answersA[6] === answersB[6]) {
    sharedStrengths.push(`Synchronized sleep routine (both typically sleep ${answersA[6].toLowerCase()}).`);
  }

  if (answersA[18] === answersB[18]) {
    sharedStrengths.push(`Mutual alignment on room vibe (both prefer a ${answersA[18].toLowerCase()} atmosphere).`);
  }

  if (answersA[20] === 'Very important' && answersB[20] === 'Very important') {
    sharedStrengths.push('Both place high value on personal space and individual privacy.');
  }

  if (answersA[22] === 'Calm discussion' && answersB[22] === 'Calm discussion') {
    sharedStrengths.push('Constructive communication style: both prioritize calm discussions when resolving issues.');
  }

  if (answersA[27] === answersB[27]) {
    sharedStrengths.push(`Compatible study acoustics (both concentrate best with ${answersA[27].toLowerCase()}).`);
  }

  // Fallbacks if high score but specific matches weren't captured above
  if (sharedStrengths.length === 0) {
    if (result.overallScore >= 60) {
      sharedStrengths.push('Balanced daily rhythm with adaptable personal routines.');
      sharedStrengths.push('General willingness to cooperate on room hygiene and study hours.');
    } else {
      sharedStrengths.push('Both students value honest feedback and mutual respect in student living.');
    }
  }

  // Extract potential differences from Q1-Q30
  if (answersA[6] !== answersB[6]) {
    potentialDifferences.push(
      `Different sleep times (${studentA.name}: ${answersA[6]} vs ${studentB.name}: ${answersB[6]}).`
    );
    discussionTopics.push('Establishing night lamp usage and silent typing hours after bedtime.');
  }

  if (answersA[16] !== answersB[16]) {
    potentialDifferences.push(
      `Friend-hosting frequency varies (${studentA.name}: ${answersA[16]} vs ${studentB.name}: ${answersB[16]}).`
    );
    discussionTopics.push('Agreeing on daytime visitor notice and exam-week guest curfews.');
  }

  if (answersA[12] !== answersB[12]) {
    potentialDifferences.push(
      `Varying organization styles (${studentA.name}: ${answersA[12]} vs ${studentB.name}: ${answersB[12]}).`
    );
  }

  if (answersA[8] !== answersB[8]) {
    potentialDifferences.push(
      `Sleep depth variance: ${studentA.name} is a ${answersA[8].toLowerCase()} while ${studentB.name} is a ${answersB[8].toLowerCase()}.`
    );
    discussionTopics.push('Morning alarm tone volume and snooze protocol.');
  }

  // Include deal breaker warnings in discussion topics
  dealBreakers.warnings.forEach((w) => {
    discussionTopics.push(`${w.title}: ${w.message}`);
  });

  if (discussionTopics.length === 0) {
    discussionTopics.push('Confirming shared AC temperature bands and laundry rotation schedule.');
  }

  // Synthesize contextual AI Recommendation
  let recommendation = '';
  if (result.overallScore >= 90) {
    recommendation = `Exceptional lifestyle cohesion! ${studentA.name} and ${studentB.name} share deeply congruent sleep cycles, study habits, and cleanliness expectations. Your baseline compatibility suggests a harmonious and distraction-free academic year together.`;
  } else if (result.overallScore >= 75) {
    recommendation = `Strong, comfortable compatibility! You two share key lifestyle values including similar study focus and respectful communication. With a quick upfront chat regarding visitor policies and night desk lamps, you should experience a very cooperative roommate dynamic.`;
  } else if (result.overallScore >= 60) {
    recommendation = `Moderate compatibility with noticeable differences. While both of you share core values of mutual understanding, differences in daily routines or social habits exist. Establishing clear ground rules during the first week will ensure a positive shared living experience.`;
  } else if (result.overallScore >= 40) {
    recommendation = `Low baseline match. Notable contrasts exist in your sleeping schedules, cleanliness standards, or guest expectations. Room sharing is possible if both parties are exceptionally adaptable, but expect to negotiate house rules actively.`;
  } else {
    recommendation = `Significant divergence in lifestyle and study habits. Your habits, daily routines, and social preferences pull in substantially opposite directions. Finding an alternative roommate with closer routine alignment is strongly advised.`;
  }

  return {
    studentA,
    studentB,
    overallScore: result.overallScore,
    statusTier: result.resultTier.tier,
    meaning: result.resultTier.meaning,
    resultTier: result.resultTier,
    categoryScores: result.categoryScores,
    sharedStrengths,
    potentialDifferences,
    dealBreakers,
    discussionTopics,
    recommendation,
    personalitySummaryA: result.personalityA,
    personalitySummaryB: result.personalityB,
    generatedAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  };
}
