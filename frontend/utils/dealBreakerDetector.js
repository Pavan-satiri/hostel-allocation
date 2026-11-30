// src/utils/dealBreakerDetector.js
// Analyzes Q31–Q35 (Deal-Breaker Section) to surface alignment, warnings, and suggested discussion items.
// Does NOT alter numerical scores or automatically reject candidates.

export function detectDealBreakers(answersA, answersB) {
  if (!answersA || !answersB) {
    return {
      warnings: [],
      hasCriticalDifferences: false,
      items: []
    };
  }

  const warnings = [];
  const items = [];

  // Q31: Room atmosphere (Quiet room vs Social room)
  const q31A = answersA[31];
  const q31B = answersB[31];
  let q31Status = 'Aligned';
  let q31Note = 'Both share compatible room ambiance expectations.';

  if (
    (q31A === 'Quiet room' && q31B === 'Social room') ||
    (q31A === 'Social room' && q31B === 'Quiet room')
  ) {
    q31Status = 'Needs Discussion';
    q31Note = 'One prefers a quiet sanctuary while the other enjoys a vibrant social room.';
    warnings.push({
      key: 'room_atmosphere',
      severity: 'medium',
      title: 'Opposing Room Atmosphere Preference',
      message: 'Quiet hours and in-room social gatherings should be mutually agreed upon.'
    });
  } else if (q31A !== q31B) {
    q31Status = 'Negotiable';
    q31Note = 'One student has a specific preference while the other is flexible.';
  }

  items.push({
    id: 31,
    title: 'Room Atmosphere',
    question: 'Strongest room preference',
    studentA: q31A || 'Not specified',
    studentB: q31B || 'Not specified',
    status: q31Status,
    note: q31Note
  });

  // Q32: Guest boundaries
  const q32A = answersA[32];
  const q32B = answersB[32];
  let q32Status = 'Aligned';
  let q32Note = 'Mutual respect for visitor and guest boundaries.';

  if (
    (q32A === 'No guests' && q32B === 'Guests are generally okay') ||
    (q32A === 'Guests are generally okay' && q32B === 'No guests')
  ) {
    q32Status = 'Needs Discussion';
    q32Note = 'Direct conflict between a zero-guest policy and an open-door preference.';
    warnings.push({
      key: 'guest_boundary',
      severity: 'high',
      title: 'Guest Policy Should Be Discussed',
      message: 'Strict rules on outside visitors and study groups must be clarified beforehand.'
    });
  } else if (q32A !== q32B) {
    q32Status = 'Negotiable';
    q32Note = 'Prior permission requirement bridges the guest expectations.';
  }

  items.push({
    id: 32,
    title: 'Guest Boundaries',
    question: 'Boundary regarding guests',
    studentA: q32A || 'Not specified',
    studentB: q32B || 'Not specified',
    status: q32Status,
    note: q32Note
  });

  // Q33: Consistent sleep schedule
  const q33A = answersA[33];
  const q33B = answersB[33];
  let q33Status = 'Aligned';
  let q33Note = 'Comparable attitude towards sleep routine rigidity.';

  if (
    (q33A === 'Essential' && q33B === 'Not important') ||
    (q33A === 'Not important' && q33B === 'Essential')
  ) {
    q33Status = 'Needs Discussion';
    q33Note = 'One roommate requires strict sleep quiet, while the other maintains an irregular schedule.';
    warnings.push({
      key: 'sleep_consistency',
      severity: 'high',
      title: 'Potential Sleep Schedule Conflict',
      message: 'Different expectations regarding bedtime quiet hours and morning alarms.'
    });
  } else if (q33A !== q33B) {
    q33Status = 'Negotiable';
    q33Note = 'Adaptable sleeping habits with minor adjustments.';
  }

  items.push({
    id: 33,
    title: 'Sleep Schedule Rigidity',
    question: 'Maintaining consistent sleep schedule',
    studentA: q33A || 'Not specified',
    studentB: q33B || 'Not specified',
    status: q33Status,
    note: q33Note
  });

  // Q34: Cleanliness level
  const q34A = answersA[34];
  const q34B = answersB[34];
  let q34Status = 'Aligned';
  let q34Note = 'Harmonious cleanliness and tidiness standards.';

  if (
    (q34A === 'Very tidy at all times' && q34B === 'Flexible') ||
    (q34A === 'Flexible' && q34B === 'Very tidy at all times')
  ) {
    q34Status = 'Needs Discussion';
    q34Note = 'Very high cleanliness expectation vs relaxed/flexible tidiness.';
    warnings.push({
      key: 'cleanliness_standard',
      severity: 'medium',
      title: 'Different Cleanliness Expectations',
      message: 'Agree on a weekly cleaning chore schedule and immediate trash disposal.'
    });
  } else if (q34A !== q34B) {
    q34Status = 'Negotiable';
    q34Note = 'Generally tidy standards match comfortably.';
  }

  items.push({
    id: 34,
    title: 'Cleanliness Standards',
    question: 'Expected level of cleanliness',
    studentA: q34A || 'Not specified',
    studentB: q34B || 'Not specified',
    status: q34Status,
    note: q34Note
  });

  // Q35: Custom Non-Negotiables
  const q35A = answersA[35];
  const q35B = answersB[35];
  items.push({
    id: 35,
    title: 'Personal Non-Negotiables',
    question: 'Habits or situations uncomfortable to share',
    studentA: q35A || 'None explicitly mentioned',
    studentB: q35B || 'None explicitly mentioned',
    status: 'Personal Note',
    note: 'Shared for mutual review and transparency prior to room locking.'
  });

  return {
    warnings,
    hasCriticalDifferences: warnings.length > 0,
    items
  };
}
