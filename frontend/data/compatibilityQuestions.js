// src/data/compatibilityQuestions.js
// Exact 35-Question Personality & Roommate Compatibility Assessment
// Category weights: Q1-Q5 (20%), Q6-Q10 (20%), Q11-Q15 (20%), Q16-Q20 (15%), Q21-Q25 (15%), Q26-Q30 (10%)
// Deal-breakers: Q31-Q35 (Separate analytical section)

export const CATEGORIES = [
  {
    id: 'cat_personality',
    name: 'Personality & Behaviour',
    questionRange: 'Q1–Q5',
    weight: 0.20,
    percentage: 20,
    icon: 'Sparkles',
    description: 'Personal disposition, temperament, stress responses, and sharing comfort.'
  },
  {
    id: 'cat_sleeping',
    name: 'Sleeping & Daily Routine',
    questionRange: 'Q6–Q10',
    weight: 0.20,
    percentage: 20,
    icon: 'Moon',
    description: 'Bedtimes, wake-up schedules, sleep depth, and alarm sensitivities.'
  },
  {
    id: 'cat_cleanliness',
    name: 'Cleanliness & Personal Habits',
    questionRange: 'Q11–Q15',
    weight: 0.20,
    percentage: 20,
    icon: 'Sparkle',
    description: 'Room cleaning frequency, personal organization, and hygiene priorities.'
  },
  {
    id: 'cat_social',
    name: 'Social Life & Personal Boundaries',
    questionRange: 'Q16–Q20',
    weight: 0.15,
    percentage: 15,
    icon: 'Users',
    description: 'Hosting friends, guest permissions, personal privacy, and shared boundaries.'
  },
  {
    id: 'cat_communication',
    name: 'Communication & Conflict Management',
    questionRange: 'Q21–Q25',
    weight: 0.15,
    percentage: 15,
    icon: 'MessageSquare',
    description: 'Conflict resolution style, direct feedback comfort, and mutual understanding.'
  },
  {
    id: 'cat_study',
    name: 'Study Habits & Lifestyle',
    questionRange: 'Q26–Q30',
    weight: 0.10,
    percentage: 10,
    icon: 'BookOpen',
    description: 'In-room study hours, concentration environment, and ideal atmosphere.'
  }
];

export const COMPATIBILITY_QUESTIONS = [
  // CATEGORY 1: PERSONALITY & BEHAVIOUR (Q1-Q5, 20%)
  {
    id: 1,
    categoryId: 'cat_personality',
    categoryName: 'Personality & Behaviour',
    question: 'How would you describe your personality?',
    options: ['Introvert', 'Extrovert', 'Ambivert'],
    type: 'single'
  },
  {
    id: 2,
    categoryId: 'cat_personality',
    categoryName: 'Personality & Behaviour',
    question: 'How do you usually spend your free time?',
    options: ['Alone', 'With friends', 'Both'],
    type: 'single'
  },
  {
    id: 3,
    categoryId: 'cat_personality',
    categoryName: 'Personality & Behaviour',
    question: 'When you feel stressed, what do you prefer?',
    options: ['Talk to someone', 'Stay alone', 'Listen to music'],
    type: 'single'
  },
  {
    id: 4,
    categoryId: 'cat_personality',
    categoryName: 'Personality & Behaviour',
    question: 'How do you react when someone disagrees with you?',
    options: ['Discuss calmly', 'Get defensive', 'Avoid the conversation'],
    type: 'single'
  },
  {
    id: 5,
    categoryId: 'cat_personality',
    categoryName: 'Personality & Behaviour',
    question: 'Are you comfortable sharing your personal belongings?',
    options: ['Yes', 'Sometimes', 'No'],
    type: 'single'
  },

  // CATEGORY 2: SLEEPING & DAILY ROUTINE (Q6-Q10, 20%)
  {
    id: 6,
    categoryId: 'cat_sleeping',
    categoryName: 'Sleeping & Daily Routine',
    question: 'What time do you usually sleep?',
    options: ['Before 10 PM', '10 PM–12 AM', 'After 12 AM'],
    type: 'single'
  },
  {
    id: 7,
    categoryId: 'cat_sleeping',
    categoryName: 'Sleeping & Daily Routine',
    question: 'What time do you usually wake up?',
    options: ['Before 6 AM', '6 AM–8 AM', 'After 8 AM'],
    type: 'single'
  },
  {
    id: 8,
    categoryId: 'cat_sleeping',
    categoryName: 'Sleeping & Daily Routine',
    question: 'Are you a light or heavy sleeper?',
    options: ['Light sleeper', 'Heavy sleeper', 'Normal sleeper'],
    type: 'single'
  },
  {
    id: 9,
    categoryId: 'cat_sleeping',
    categoryName: 'Sleeping & Daily Routine',
    question: 'Do you prefer studying at night or during the day?',
    options: ['Night', 'Day', 'Both'],
    type: 'single'
  },
  {
    id: 10,
    categoryId: 'cat_sleeping',
    categoryName: 'Sleeping & Daily Routine',
    question: 'How do you feel about your roommate using an alarm early in the morning?',
    options: ['Comfortable', 'Depends', 'Disturbing'],
    type: 'single'
  },

  // CATEGORY 3: CLEANLINESS & PERSONAL HABITS (Q11-Q15, 20%)
  {
    id: 11,
    categoryId: 'cat_cleanliness',
    categoryName: 'Cleanliness & Personal Habits',
    question: 'How often do you clean your room?',
    options: ['Daily', 'Weekly', 'Occasionally'],
    type: 'single'
  },
  {
    id: 12,
    categoryId: 'cat_cleanliness',
    categoryName: 'Cleanliness & Personal Habits',
    question: 'How do you manage your belongings?',
    options: ['Very organised', 'Moderately organised', 'Messy'],
    type: 'single'
  },
  {
    id: 13,
    categoryId: 'cat_cleanliness',
    categoryName: 'Cleanliness & Personal Habits',
    question: 'How do you feel about unwashed dishes or clothes lying around?',
    options: ['Cannot tolerate', "Doesn't bother me much", 'Depends'],
    type: 'single'
  },
  {
    id: 14,
    categoryId: 'cat_cleanliness',
    categoryName: 'Cleanliness & Personal Habits',
    question: 'Do you prefer sharing cleaning responsibilities?',
    options: ['Yes', 'No', 'Depends'],
    type: 'single'
  },
  {
    id: 15,
    categoryId: 'cat_cleanliness',
    categoryName: 'Cleanliness & Personal Habits',
    question: 'How important is room hygiene to you?',
    options: ['Very important', 'Moderately important', 'Not a priority'],
    type: 'single'
  },

  // CATEGORY 4: SOCIAL LIFE & PERSONAL BOUNDARIES (Q16-Q20, 15%)
  {
    id: 16,
    categoryId: 'cat_social',
    categoryName: 'Social Life & Personal Boundaries',
    question: 'How often do you like inviting friends to your room?',
    options: ['Frequently', 'Occasionally', 'Rarely'],
    type: 'single'
  },
  {
    id: 17,
    categoryId: 'cat_social',
    categoryName: 'Social Life & Personal Boundaries',
    question: 'Are you comfortable with your roommate having guests?',
    options: ['Yes', 'Only with prior permission', 'No'],
    type: 'single'
  },
  {
    id: 18,
    categoryId: 'cat_social',
    categoryName: 'Social Life & Personal Boundaries',
    question: 'Do you prefer a quiet room or a social environment?',
    options: ['Quiet', 'Social', 'Balanced'],
    type: 'single'
  },
  {
    id: 19,
    categoryId: 'cat_social',
    categoryName: 'Social Life & Personal Boundaries',
    question: 'How do you feel about sharing food with your roommate?',
    options: ['Always', 'Sometimes', 'Prefer not to'],
    type: 'single'
  },
  {
    id: 20,
    categoryId: 'cat_social',
    categoryName: 'Social Life & Personal Boundaries',
    question: 'How important is personal privacy to you?',
    options: ['Very important', 'Moderately important', 'Not important'],
    type: 'single'
  },

  // CATEGORY 5: COMMUNICATION & CONFLICT MANAGEMENT (Q21-Q25, 15%)
  {
    id: 21,
    categoryId: 'cat_communication',
    categoryName: 'Communication & Conflict Management',
    question: 'If your roommate does something that annoys you, what would you do?',
    options: ['Talk directly', 'Ignore it', 'Complain to someone'],
    type: 'single'
  },
  {
    id: 22,
    categoryId: 'cat_communication',
    categoryName: 'Communication & Conflict Management',
    question: 'How do you prefer resolving disagreements?',
    options: ['Calm discussion', 'Take some time before discussing', 'Avoid confrontation'],
    type: 'single'
  },
  {
    id: 23,
    categoryId: 'cat_communication',
    categoryName: 'Communication & Conflict Management',
    question: 'Are you comfortable receiving feedback about your habits?',
    options: ['Yes', 'Sometimes', 'No'],
    type: 'single'
  },
  {
    id: 24,
    categoryId: 'cat_communication',
    categoryName: 'Communication & Conflict Management',
    question: 'What would you do if your roommate repeatedly disturbed your sleep?',
    options: ['Discuss it', 'Adjust myself', 'Escalate the issue'],
    type: 'single'
  },
  {
    id: 25,
    categoryId: 'cat_communication',
    categoryName: 'Communication & Conflict Management',
    question: 'How important is mutual understanding in a roommate relationship?',
    options: ['Very important', 'Important', 'Not important'],
    type: 'single'
  },

  // CATEGORY 6: STUDY HABITS & LIFESTYLE (Q26-Q30, 10%)
  {
    id: 26,
    categoryId: 'cat_study',
    categoryName: 'Study Habits & Lifestyle',
    question: 'How many hours do you usually study in your room?',
    options: ['1–2 hours', '3–5 hours', 'More than 5 hours'],
    type: 'single'
  },
  {
    id: 27,
    categoryId: 'cat_study',
    categoryName: 'Study Habits & Lifestyle',
    question: 'What environment helps you concentrate?',
    options: ['Complete silence', 'Soft music', 'Background noise'],
    type: 'single'
  },
  {
    id: 28,
    categoryId: 'cat_study',
    categoryName: 'Study Habits & Lifestyle',
    question: 'Do you prefer studying alone or with someone?',
    options: ['Alone', 'Together', 'Both'],
    type: 'single'
  },
  {
    id: 29,
    categoryId: 'cat_study',
    categoryName: 'Study Habits & Lifestyle',
    question: 'How frequently do you exercise or participate in physical activities?',
    options: ['Daily', 'Sometimes', 'Rarely'],
    type: 'single'
  },
  {
    id: 30,
    categoryId: 'cat_study',
    categoryName: 'Study Habits & Lifestyle',
    question: 'What is your ideal hostel room environment?',
    options: ['Peaceful', 'Disciplined', 'Friendly and social', 'Balanced'],
    type: 'single'
  },

  // SECTION 2: IMPORTANT ROOMMATE PREFERENCES & DEAL-BREAKERS (Q31-Q35)
  {
    id: 31,
    categoryId: 'cat_dealbreakers',
    categoryName: 'Important Roommate Preferences & Deal-Breakers',
    question: 'What is your strongest room preference?',
    options: ['Quiet room', 'Social room', 'No strong preference'],
    type: 'single',
    isDealBreaker: true,
    dealBreakerKey: 'roomAtmosphere'
  },
  {
    id: 32,
    categoryId: 'cat_dealbreakers',
    categoryName: 'Important Roommate Preferences & Deal-Breakers',
    question: 'What is your boundary regarding guests?',
    options: ['No guests', 'Guests only with prior permission', 'Guests are generally okay'],
    type: 'single',
    isDealBreaker: true,
    dealBreakerKey: 'guestBoundary'
  },
  {
    id: 33,
    categoryId: 'cat_dealbreakers',
    categoryName: 'Important Roommate Preferences & Deal-Breakers',
    question: 'How important is maintaining a consistent sleep schedule?',
    options: ['Essential', 'Preferable', 'Not important'],
    type: 'single',
    isDealBreaker: true,
    dealBreakerKey: 'sleepConsistency'
  },
  {
    id: 34,
    categoryId: 'cat_dealbreakers',
    categoryName: 'Important Roommate Preferences & Deal-Breakers',
    question: 'What level of cleanliness do you expect?',
    options: ['Very tidy at all times', 'Generally tidy', 'Flexible'],
    type: 'single',
    isDealBreaker: true,
    dealBreakerKey: 'cleanlinessStandard'
  },
  {
    id: 35,
    categoryId: 'cat_dealbreakers',
    categoryName: 'Important Roommate Preferences & Deal-Breakers',
    question: 'Is there any habit or situation you cannot comfortably share a room with?',
    options: [],
    type: 'text',
    placeholder: 'e.g., Loud calls after midnight, strong perfumes/incense, unattended food, snoring sensitivity...',
    isDealBreaker: true,
    dealBreakerKey: 'customNonNegotiables'
  }
];

export const TOTAL_QUESTIONS_COUNT = COMPATIBILITY_QUESTIONS.length; // 35
export const NUMERICAL_QUESTIONS_COUNT = 30; // Q1 to Q30
export const DEAL_BREAKER_QUESTIONS_COUNT = 5; // Q31 to Q35
