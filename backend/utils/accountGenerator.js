// backend/utils/accountGenerator.js
// Utility to generate UID and initial temporary password based on user specifications

/**
 * Generates a 7-digit UID for students based on joining year.
 * Rules:
 * - 7 digits in total
 * - If joining year is 2024 -> starts with "124"
 * - If joining year is 2025 -> starts with "125"
 * - If joining year is 2023 -> starts with "123"
 * - Formula: prefix (3 digits: '1' + 2-digit year) + 4 random/sequential digits
 * Example: 2024 -> "1244821", 2025 -> "1258902"
 */
export function generateStudentUid(joiningYear = 2024, existingUids = []) {
  const yearNum = Number(joiningYear) || new Date().getFullYear();
  const lastTwoDigits = String(yearNum).slice(-2);
  const prefix = `1${lastTwoDigits}`; // e.g., 2024 -> "124", 2025 -> "125"

  let candidate = '';
  let attempts = 0;
  do {
    // 4 digits to make total 7 digits
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    candidate = `${prefix}${randomSuffix}`;
    attempts++;
  } while (existingUids.includes(candidate) && attempts < 100);

  return candidate;
}

/**
 * Generates a 4-digit UID for wardens.
 * Example: "4821", "5012"
 */
export function generateWardenUid(existingUids = []) {
  let candidate = '';
  let attempts = 0;
  do {
    candidate = String(Math.floor(1000 + Math.random() * 9000));
    attempts++;
  } while (existingUids.includes(candidate) && attempts < 100);

  return candidate;
}

/**
 * Generates initial temporary password:
 * e.g., "Pass@1244821" or "Lpu@<uid>"
 */
export function generateDefaultPassword(uid, role = 'student') {
  return `${role === 'admin' ? 'Admin' : role === 'warden' ? 'Warden' : 'Student'}@${uid}`;
}
