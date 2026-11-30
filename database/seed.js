import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { connectDatabase, disconnectDatabase } from './connection.js';
import {
  User,
  Hostel,
  Room,
  Student,
  CompatibilityAnswer,
  CompatibilityHistory,
  Application,
  Leave,
  RoomTransfer,
  Complaint,
  Payment,
  Announcement,
  Visitor,
  Warden,
  Appointment,
  Policy,
  AuditLog,
  Notification
} from './models/index.js';
import {
  INITIAL_HOSTELS,
  INITIAL_ROOMS,
  INITIAL_APPLICATIONS,
  INITIAL_LEAVES,
  INITIAL_ROOM_TRANSFERS,
  INITIAL_COMPLAINTS,
  INITIAL_PAYMENTS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_VISITORS,
  INITIAL_POLICIES,
  INITIAL_AUDIT_LOGS,
  INITIAL_WARDENS,
  INITIAL_APPOINTMENTS,
  MOCK_USERS
} from '../frontend/data/mockData.js';
import { DEMO_STUDENTS } from '../frontend/data/students.js';
import { BASELINE_STUDENT_ANSWERS } from '../frontend/data/compatibilityMockAnswers.js';

function hashPassword(raw) {
  return crypto.createHash('sha256').update(String(raw)).digest('hex');
}

export async function seedDatabase({ force = false } = {}) {
  await connectDatabase();

  if (!force) {
    const existingCount = await Hostel.countDocuments();
    if (existingCount > 0) {
      return { seeded: false, reason: 'MongoDB already populated' };
    }
  }

  if (force) {
    await Promise.all([
      User.deleteMany({}),
      Hostel.deleteMany({}),
      Room.deleteMany({}),
      Student.deleteMany({}),
      CompatibilityAnswer.deleteMany({}),
      CompatibilityHistory.deleteMany({}),
      Application.deleteMany({}),
      Leave.deleteMany({}),
      RoomTransfer.deleteMany({}),
      Complaint.deleteMany({}),
      Payment.deleteMany({}),
      Announcement.deleteMany({}),
      Visitor.deleteMany({}),
      Warden.deleteMany({}),
      Appointment.deleteMany({}),
      Policy.deleteMany({}),
      AuditLog.deleteMany({}),
      Notification.deleteMany({})
    ]);
  }

  // Prepare demo students with standard 7-digit UID and default password
  // (e.g. joining year 2024 -> 124xxxx with password Student@<uid>)
  const studentsToInsert = DEMO_STUDENTS.map((s) => {
    const regNo = String(s.regNo);
    const password = `Student@${regNo}`;
    return {
      ...s,
      password,
      passwordHash: hashPassword(password)
    };
  });

  // Prepare demo wardens with 4-digit UID and default password
  // e.g. 4001 -> Warden@4001
  const wardenUidMap = {
    'wrd-1': '4001',
    'wrd-2': '4002',
    'wrd-3': '4003',
    'wrd-4': '4004'
  };

  const wardensToInsert = INITIAL_WARDENS.map((w) => {
    const uid = wardenUidMap[w.id] || String(Math.floor(1000 + Math.random() * 9000));
    const password = `Warden@${uid}`;
    return {
      ...w,
      id: uid,
      password,
      passwordHash: hashPassword(password)
    };
  });

  const usersToInsert = [
    ...studentsToInsert.map((s) => ({
      id: s.id,
      username: s.regNo,
      email: s.email,
      passwordHash: hashPassword(s.password),
      role: 'student',
      name: s.name,
      avatar: s.avatar,
      metadata: { regNo: s.regNo, password: s.password }
    }))
  ];

  // Primary Warden User Account
  const primaryWarden = wardensToInsert[0];
  if (primaryWarden) {
    usersToInsert.push({
      id: primaryWarden.id,
      username: primaryWarden.id,
      email: primaryWarden.email,
      passwordHash: hashPassword(primaryWarden.password),
      role: 'warden',
      name: primaryWarden.name,
      avatar: primaryWarden.avatar || '',
      metadata: {
        id: primaryWarden.id,
        name: primaryWarden.name,
        role: 'warden',
        email: primaryWarden.email,
        phone: primaryWarden.phone,
        password: primaryWarden.password
      }
    });
  }

  // Admin User Account
  if (MOCK_USERS?.admin) {
    const adminPassword = 'Admin@123';
    usersToInsert.push({
      id: 'adm-01',
      username: 'admin',
      email: MOCK_USERS.admin.email || 'admin@university.edu',
      passwordHash: hashPassword(adminPassword),
      role: 'admin',
      name: MOCK_USERS.admin.name || 'Chief Hostel Administrator',
      avatar: MOCK_USERS.admin.avatar || '',
      metadata: {
        id: 'adm-01',
        name: MOCK_USERS.admin.name || 'Chief Hostel Administrator',
        role: 'admin',
        password: adminPassword,
        ...MOCK_USERS.admin
      }
    });
  }

  const answersDocs = Object.entries(BASELINE_STUDENT_ANSWERS).map(([regNo, answers]) => ({
    regNo,
    answers
  }));

  const initialHistories = [
    { regNo: '12400001', timestamp: 'Nov 15, 2026', personalityTendency: 'Introverted tendencies', score: 92, answersCount: 35 },
    { regNo: '12400002', timestamp: 'Nov 16, 2026', personalityTendency: 'Ambiverted tendencies', score: 88, answersCount: 35 }
  ];

  const defaultNotifications = [
    {
      id: 'notif-1',
      title: 'Compatibility Engine Updated',
      message: 'New 35-question personality assessment is now active for all student residents.',
      time: 'Just now',
      read: false,
      type: 'info'
    },
    {
      id: 'notif-2',
      title: 'Allocation Cycle Initiated',
      message: 'Spring 2027 draft batch allocation running with policy priority rules.',
      time: '1 hour ago',
      read: false,
      type: 'info'
    }
  ];

  await Promise.all([
    User.insertMany(usersToInsert),
    Hostel.insertMany(INITIAL_HOSTELS),
    Room.insertMany(INITIAL_ROOMS),
    Student.insertMany(studentsToInsert),
    CompatibilityAnswer.insertMany(answersDocs),
    CompatibilityHistory.insertMany(initialHistories),
    Application.insertMany(INITIAL_APPLICATIONS),
    Leave.insertMany(INITIAL_LEAVES),
    RoomTransfer.insertMany(INITIAL_ROOM_TRANSFERS),
    Complaint.insertMany(INITIAL_COMPLAINTS),
    Payment.insertMany(INITIAL_PAYMENTS),
    Announcement.insertMany(INITIAL_ANNOUNCEMENTS),
    Visitor.insertMany(INITIAL_VISITORS),
    Warden.insertMany(wardensToInsert),
    Appointment.insertMany(INITIAL_APPOINTMENTS),
    Policy.create({ id: 'default', data: INITIAL_POLICIES }),
    AuditLog.insertMany(INITIAL_AUDIT_LOGS),
    Notification.insertMany(defaultNotifications)
  ]);

  return { seeded: true, collectionsSeeded: 18 };
}

/**
 * Helper to print seeded test accounts, IDs, and passwords to console.
 */
export function printSeededCredentials() {
  console.log('\n======================================================');
  console.log('         HOSTELMATRIX SEEDED ACCOUNTS & CREDENTIALS   ');
  console.log('======================================================');
  console.log('👑 ADMINISTRATOR:');
  console.log('   UID / Identifier : admin (or admin.hostels@lpu.in)');
  console.log('   Password         : Admin@123');
  console.log('------------------------------------------------------');
  console.log('🛡️ WARDENS (4-digit UID):');
  console.log('   UID: 4001 | Dr. Rajesh Kumar     | Pass: Warden@4001');
  console.log('   UID: 4002 | Dr. Sunita Mukherjee | Pass: Warden@4002');
  console.log('   UID: 4003 | Prof. Amitava Ghosh  | Pass: Warden@4003');
  console.log('   UID: 4004 | Dr. Harpreet Singh   | Pass: Warden@4004');
  console.log('------------------------------------------------------');
  console.log('🎓 STUDENTS (7-digit UID, e.g. 124xxxx for 2024 batch):');
  console.log('   UID: 12400001 | Aanya Sharma     | Pass: Student@12400001');
  console.log('   UID: 12400002 | L Jithesh        | Pass: Student@12400002');
  console.log('   UID: 12400003 | Rohan Verma      | Pass: Student@12400003');
  console.log('   UID: 12400004 | Arjun Kapoor     | Pass: Student@12400004');
  console.log('   UID: 12400005 | Sneha Iyer       | Pass: Student@12400005');
  console.log('   UID: 12400006 | Priya Nair       | Pass: Student@12400006');
  console.log('   UID: 12400007 | Devansh Joshi    | Pass: Student@12400007');
  console.log('   UID: 12400008 | Ananya Gupta     | Pass: Student@12400008');
  console.log('======================================================\n');
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  const force = process.argv.includes('--reset');
  const showList = process.argv.includes('--list') || process.argv.includes('-l');

  if (showList) {
    printSeededCredentials();
    process.exit(0);
  }

  seedDatabase({ force })
    .then(async (res) => {
      console.log('MongoDB seed result:', res);
      printSeededCredentials();
      await disconnectDatabase();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('MongoDB seed failed:', err);
      await disconnectDatabase();
      process.exit(1);
    });
}
