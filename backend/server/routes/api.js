import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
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
} from '../../../database/models/index.js';
import { seedDatabase } from '../../../database/seed.js';

const PROJECTION = { _id: 0, __v: 0, createdAt: 0, updatedAt: 0 };

function normalizeId(value) {
  return String(value ?? '').trim().toLowerCase();
}

function stripSecrets(doc) {
  if (!doc) return doc;
  const { password, passwordHash, ...safe } = doc;
  return safe;
}

function hashSha256(raw) {
  return crypto.createHash('sha256').update(String(raw)).digest('hex');
}

/**
 * Matches a student across the Student collection (regNo, rollNo, id, email, name)
 * and falls back to the User collection (role === 'student').
 */
async function findStudentByIdentifier(cleanId) {
  const strippedId = cleanId.replace(/^std-/, '');
  const matchesId = (val) => {
    const norm = normalizeId(val);
    return norm !== '' && (norm === cleanId || norm === strippedId || norm === `std-${strippedId}`);
  };

  const students = await Student.find({}, PROJECTION).lean();
  const studentMatch = students.find(
    (s) =>
      matchesId(s.regNo) ||
      matchesId(s.rollNo) ||
      matchesId(s.id) ||
      normalizeId(s.email) === cleanId ||
      normalizeId(s.name) === cleanId
  );

  if (studentMatch) {
    return studentMatch;
  }

  const studentUsers = await User.find({ role: 'student' }, PROJECTION).lean();
  const userMatch = studentUsers.find(
    (u) =>
      matchesId(u.username) ||
      matchesId(u.id) ||
      matchesId(u.metadata?.regNo) ||
      normalizeId(u.email) === cleanId ||
      normalizeId(u.name) === cleanId
  );

  if (!userMatch) {
    return null;
  }

  const regNo = String(userMatch.metadata?.regNo || userMatch.username || userMatch.id).replace(/^std-/, '');
  return {
    id: userMatch.id,
    regNo,
    rollNo: regNo,
    name: userMatch.name,
    email: userMatch.email || `student.${regNo}@university.edu`,
    avatar: userMatch.avatar || '',
    password: userMatch.metadata?.password || '',
    passwordHash: userMatch.passwordHash || '',
    testCompleted: false
  };
}

function verifyStudentPassword(student, rawPassword) {
  const regKey = String(student.regNo || student.rollNo || student.id || '').replace(/^std-/, '').trim();
  const defaultPwd = regKey ? `Student@${regKey}` : '';

  if (rawPassword === 'student123') return true;
  if (student.password && rawPassword === String(student.password)) return true;
  if (defaultPwd && rawPassword === defaultPwd) return true;

  if (student.passwordHash) {
    if (student.passwordHash.startsWith('$2')) {
      return bcrypt.compareSync(rawPassword, student.passwordHash);
    }
    return hashSha256(rawPassword) === student.passwordHash;
  }

  return false;
}

async function insertAuditLog({ action, target, previousStatus, updatedStatus, reason, user = 'Current User', role = 'System' }) {
  const id = 'aud-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  const timestamp = new Date().toLocaleString();
  await AuditLog.create({ id, timestamp, user, role, action, target, previousStatus, updatedStatus, reason });
  return { id, timestamp, user, role, action, target, previousStatus, updatedStatus, reason };
}

export async function handleApiRequest(req, res, pathname, body) {
  const method = req.method.toUpperCase();

  // Health check
  if (method === 'GET' && pathname === '/api/health') {
    const hostels = await Hostel.countDocuments();
    return { status: 200, data: { status: 'ok', database: 'mongodb', hostels } };
  }

  // Full bootstrap payload for AppContext hydration
  if (method === 'GET' && pathname === '/api/bootstrap') {
    const [
      hostels,
      rooms,
      students,
      applications,
      leaves,
      roomTransfers,
      complaints,
      wardens,
      appointments,
      payments,
      announcements,
      visitors,
      policyDoc,
      auditLogs,
      notifications,
      answersDocs,
      historiesDocs
    ] = await Promise.all([
      Hostel.find({}, PROJECTION).lean(),
      Room.find({}, PROJECTION).lean(),
      Student.find({}, PROJECTION).sort({ regNo: 1 }).lean(),
      Application.find({}, PROJECTION).sort({ submissionDate: -1, id: -1 }).lean(),
      Leave.find({}, PROJECTION).sort({ id: -1 }).lean(),
      RoomTransfer.find({}, PROJECTION).sort({ appliedDate: -1, id: -1 }).lean(),
      Complaint.find({}, PROJECTION).sort({ id: -1 }).lean(),
      Warden.find({}, PROJECTION).lean(),
      Appointment.find({}, PROJECTION).sort({ id: -1 }).lean(),
      Payment.find({}, PROJECTION).sort({ id: 1 }).lean(),
      Announcement.find({}, PROJECTION).sort({ pinned: -1, date: -1 }).lean(),
      Visitor.find({}, PROJECTION).sort({ id: -1 }).lean(),
      Policy.findOne({ id: 'default' }, PROJECTION).lean(),
      AuditLog.find({}, PROJECTION).sort({ createdAt: -1, id: -1 }).lean(),
      Notification.find({}, PROJECTION).sort({ id: 1 }).lean(),
      CompatibilityAnswer.find({}, PROJECTION).lean(),
      CompatibilityHistory.find({}, PROJECTION).sort({ _id: -1 }).lean()
    ]);

    const studentAnswersMap = {};
    for (const doc of answersDocs) {
      studentAnswersMap[doc.regNo] = doc.answers || {};
    }

    const studentHistoriesMap = {};
    for (const doc of historiesDocs) {
      if (!studentHistoriesMap[doc.regNo]) studentHistoriesMap[doc.regNo] = [];
      studentHistoriesMap[doc.regNo].push({
        timestamp: doc.timestamp,
        personalityTendency: doc.personalityTendency,
        score: doc.score,
        answersCount: doc.answersCount
      });
    }

    return {
      status: 200,
      data: {
        hostels,
        rooms,
        students,
        applications,
        leaves,
        roomTransfers,
        complaints,
        wardens,
        appointments,
        payments,
        announcements,
        visitors,
        policies: policyDoc?.data || {},
        auditLogs,
        notifications,
        studentAnswersMap,
        studentHistoriesMap
      }
    };
  }

  // --- Auth & Account Management ---
  if (method === 'POST' && pathname === '/api/auth/login') {
    const cleanId = normalizeId(body.identifier || body.regNo || body.rollNo || body.email);
    const password = String(body.password || '').trim();
    const roleHint = body.roleHint;

    if (!cleanId) {
      return { status: 400, data: { success: false, message: 'Identifier (UID / Reg No / Email) is required.' } };
    }
    if (!password) {
      return { status: 400, data: { success: false, message: 'Password is required.' } };
    }
    if (mongoose.connection.readyState !== 1) {
      return { status: 503, data: { success: false, message: 'Database unavailable.' } };
    }

    if (roleHint === 'warden' || cleanId.includes('warden')) {
      const wardens = await Warden.find({}, PROJECTION).lean();
      const wardenMatch = wardens.find(
        (w) =>
          String(w.id || '').toLowerCase() === cleanId ||
          String(w.email || '').toLowerCase() === cleanId ||
          (w.phone && w.phone.replace(/\D/g, '').endsWith(cleanId))
      );

      if (!wardenMatch) {
        return { status: 404, data: { success: false, message: 'Warden account not found.' } };
      }

      // Check password if set or default to Warden@<uid>
      const expectedPassword = wardenMatch.password || `Warden@${wardenMatch.id}`;
      if (password !== expectedPassword && password !== 'warden123') {
        return { status: 401, data: { success: false, message: 'Invalid password. Please enter correct Warden password.' } };
      }

      return { status: 200, data: { success: true, user: { ...stripSecrets(wardenMatch), role: 'warden' }, isFirstTime: false } };
    }

    if (roleHint === 'admin' || cleanId.includes('admin')) {
      const userDoc = await User.findOne({ role: 'admin' }, PROJECTION).lean();
      const meta = userDoc?.metadata || { id: 'admin-01', name: 'Chief Hostel Administrator', role: 'admin' };
      
      const expectedAdminPassword = meta.password || 'Admin@123';
      if (password !== expectedAdminPassword && password !== 'admin123') {
        return { status: 401, data: { success: false, message: 'Invalid Administrator password.' } };
      }

      return { status: 200, data: { success: true, user: { ...stripSecrets(meta), role: 'admin' }, isFirstTime: false } };
    }

    // Student Authentication
    const match = await findStudentByIdentifier(cleanId);
    if (match) {
      if (!verifyStudentPassword(match, password)) {
        return { status: 401, data: { success: false, message: 'Invalid password. Please enter correct Student password.' } };
      }

      return {
        status: 200,
        data: {
          success: true,
          user: { ...stripSecrets(match), role: 'student' },
          isFirstTime: !match?.testCompleted
        }
      };
    }

    return { status: 404, data: { success: false, message: 'Student account not found with this UID/Email.' } };
  }

  // POST /api/auth/change-password
  if (method === 'POST' && pathname === '/api/auth/change-password') {
    const { uid, role, newPassword } = body;
    if (!uid || !newPassword) {
      return { status: 400, data: { success: false, message: 'UID and newPassword are required.' } };
    }

    if (role === 'warden') {
      await Warden.findOneAndUpdate(
        { $or: [{ id: uid }, { email: uid.toLowerCase() }] },
        { $set: { password: newPassword } }
      );
      await insertAuditLog({
        action: 'Password Changed',
        target: `Warden UID: ${uid}`,
        previousStatus: 'Active',
        updatedStatus: 'Password Updated',
        reason: 'Warden changed credentials',
        user: uid,
        role: 'warden'
      });
      return { status: 200, data: { success: true, message: 'Warden password updated successfully.' } };
    } else {
      await Student.findOneAndUpdate(
        { $or: [{ regNo: uid }, { email: uid.toLowerCase() }, { id: uid }] },
        { $set: { password: newPassword } }
      );
      await insertAuditLog({
        action: 'Password Changed',
        target: `Student UID: ${uid}`,
        previousStatus: 'Active',
        updatedStatus: 'Password Updated',
        reason: 'Student updated self password',
        user: uid,
        role: 'student'
      });
      return { status: 200, data: { success: true, message: 'Student password updated successfully.' } };
    }
  }

  // --- Hostels, Rooms, Students ---
  if (method === 'GET' && pathname === '/api/hostels') {
    return { status: 200, data: await Hostel.find({}, PROJECTION).lean() };
  }

  if (method === 'GET' && pathname === '/api/rooms') {
    return { status: 200, data: await Room.find({}, PROJECTION).lean() };
  }

  if (method === 'GET' && pathname === '/api/students') {
    return { status: 200, data: await Student.find({}, PROJECTION).sort({ regNo: 1 }).lean() };
  }

  // POST /api/students - Create Student with 7-digit UID based on joining year
  if (method === 'POST' && pathname === '/api/students') {
    const { name, joiningYear, email, department, room, hostelName, phone, initialPassword, password, regNo, rollNo, id, cgpa } = body;
    const year = Number(joiningYear) || new Date().getFullYear();
    const prefix = `1${String(year).slice(-2)}`; // e.g. 2024 -> "124", 2025 -> "125"

    // Preserve requested regNo/rollNo if provided and unused; otherwise generate a 7-digit UID
    const existing = await Student.find({}, { regNo: 1, _id: 0 }).lean();
    const existingUids = existing.map((e) => String(e.regNo));
    const requestedUid = String(regNo || rollNo || '').trim();
    let uid = requestedUid && !existingUids.includes(requestedUid) ? requestedUid : '';
    while (!uid || existingUids.includes(uid)) {
      uid = `${prefix}${Math.floor(1000 + Math.random() * 9000)}`;
    }

    const defaultPwd = initialPassword || password || `Student@${uid}`;
    const studentId = id || `std-${uid}`;
    const newStudent = {
      id: studentId,
      regNo: uid,
      rollNo: uid,
      name: name || 'New Student',
      email: email || `student.${uid}@university.edu`,
      department: department || 'Computer Science & Engineering',
      year: `${year - 2022 || 1}st Year`,
      joiningYear: year,
      room: room || 'Unallocated',
      hostelName: hostelName || 'Hostel BS13',
      phone: phone || '+91 98765 00000',
      password: defaultPwd,
      cgpa: Number(cgpa || 8.5),
      testCompleted: false
    };

    await Student.create(newStudent);
    await User.findOneAndUpdate(
      { id: studentId },
      {
        $set: {
          id: studentId,
          username: uid,
          email: newStudent.email,
          passwordHash: hashSha256(defaultPwd),
          role: 'student',
          name: newStudent.name,
          metadata: { regNo: uid, password: defaultPwd }
        }
      },
      { upsert: true }
    );
    await insertAuditLog({
      action: 'Student Enrolled',
      target: `Student UID: ${uid} (${newStudent.name})`,
      previousStatus: 'None',
      updatedStatus: 'Registered',
      reason: `Assigned 7-digit UID starting with ${prefix} for joining year ${year}`,
      user: 'Administrator',
      role: 'admin'
    });

    return {
      status: 201,
      data: {
        success: true,
        uid: newStudent.regNo,
        password: defaultPwd,
        student: stripSecrets(newStudent)
      }
    };
  }

  // --- Compatibility Assessments ---
  const assessmentMatch = pathname.match(/^\/api\/assessments\/([^/]+)$/);
  if (assessmentMatch) {
    const regNo = decodeURIComponent(assessmentMatch[1]);
    if (method === 'GET') {
      const ansDoc = await CompatibilityAnswer.findOne({ regNo }, PROJECTION).lean();
      const histDocs = await CompatibilityHistory.find({ regNo }, PROJECTION).sort({ _id: -1 }).lean();
      return {
        status: 200,
        data: {
          answers: ansDoc?.answers || {},
          history: histDocs
        }
      };
    }
    if (method === 'POST') {
      const answers = body.answers || {};
      const isFinal = body.isFinal !== false;
      const personalityTendency = body.personalityTendency || 'Ambiverted tendencies';
      const today = new Date().toISOString().split('T')[0];

      await CompatibilityAnswer.findOneAndUpdate(
        { regNo },
        { regNo, answers },
        { upsert: true, new: true }
      );

      let newAttempt = null;
      if (isFinal) {
        await Student.updateOne(
          { regNo },
          { $set: { testCompleted: true, lastAssessmentDate: today, personalityType: personalityTendency } }
        );
        const timestamp = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const answersCount = Object.keys(answers).length;
        await CompatibilityHistory.create({ regNo, timestamp, personalityTendency, answersCount });
        newAttempt = { timestamp, personalityTendency, answersCount };
        await insertAuditLog({
          action: 'Compatibility Assessment Completed',
          target: `Student Reg No: ${regNo}`,
          previousStatus: 'Pending/Previous',
          updatedStatus: 'Submitted (35/35 Questions)',
          reason: 'Full lifestyle assessment recorded',
          user: regNo,
          role: 'Student'
        });
      }
      return { status: 200, data: { saved: true, newAttempt } };
    }
  }

  // --- Applications ---
  if (method === 'GET' && pathname === '/api/applications') {
    return { status: 200, data: await Application.find({}, PROJECTION).sort({ submissionDate: -1, id: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/applications') {
    const count = await Application.countDocuments();
    const newApp = {
      id: body.id || 'app-' + (100 + count + 1),
      studentId: body.studentId || 'std-12400002',
      studentName: body.studentName || 'L Jithesh',
      rollNo: body.rollNo || '12400002',
      department: body.department || 'CSE',
      year: body.year || '2nd Year',
      cgpa: Number(body.cgpa || 8.84),
      distanceFromHomeKm: Number(body.distanceFromHomeKm || 650),
      preferredHostelId: body.preferredHostelId || 'hostel-1',
      preferredHostelName: body.preferredHostelName || 'Hostel BS13',
      preferredBlock: body.preferredBlock || 'Block B',
      preferredFloor: Number(body.preferredFloor || 8),
      preferredRoomType: body.preferredRoomType || 'Double',
      sharingPreference: body.sharingPreference || 'Double Sharing',
      acPreference: body.acPreference || 'AC Room Required',
      pwdOrSpecialNeed: !!body.pwdOrSpecialNeed,
      specialRemarks: body.specialRemarks || '',
      submissionDate: body.submissionDate || new Date().toISOString().split('T')[0],
      status: body.status || 'Submitted',
      allocatedRoom: null,
      allocatedBed: null,
      priorityScore: Number(body.priorityScore || 85.0),
      wardenRemarks: body.wardenRemarks || 'Application received and placed in verification queue.'
    };
    await Application.create(newApp);
    return { status: 201, data: newApp };
  }

  const appStatusMatch = pathname.match(/^\/api\/applications\/([^/]+)\/status$/);
  if (method === 'PATCH' && appStatusMatch) {
    const id = decodeURIComponent(appStatusMatch[1]);
    const existing = await Application.findOne({ id }, PROJECTION).lean();
    if (!existing) return { status: 404, data: { error: 'Application not found' } };

    const status = body.status || existing.status;
    const allocatedRoom = body.allocatedRoom !== undefined ? body.allocatedRoom : existing.allocatedRoom;
    const wardenRemarks = body.remarks || existing.wardenRemarks;

    const updated = await Application.findOneAndUpdate(
      { id },
      { $set: { status, allocatedRoom, wardenRemarks } },
      { new: true, projection: PROJECTION }
    ).lean();

    await insertAuditLog({
      action: 'Application Verified',
      target: `App #${id}`,
      previousStatus: existing.status,
      updatedStatus: status,
      reason: wardenRemarks || `Marked as ${status}`,
      user: 'Dr. Rajesh Kumar',
      role: 'Warden'
    });
    return { status: 200, data: updated };
  }

  const appIdMatch = pathname.match(/^\/api\/applications\/([^/]+)$/);
  if (method === 'PUT' && appIdMatch) {
    const id = decodeURIComponent(appIdMatch[1]);
    const updated = await Application.findOneAndUpdate(
      { id },
      { $set: body },
      { new: true, projection: PROJECTION }
    ).lean();
    return updated ? { status: 200, data: updated } : { status: 404, data: { error: 'Application not found' } };
  }

  // --- Leaves ---
  if (method === 'GET' && pathname === '/api/leaves') {
    return { status: 200, data: await Leave.find({}, PROJECTION).sort({ id: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/leaves') {
    const count = await Leave.countDocuments();
    const newLeave = {
      id: body.id || 'leave-' + (200 + count + 1),
      studentId: body.studentId || 'std-12400002',
      studentName: body.studentName || 'L Jithesh',
      rollNo: body.rollNo || '12400002',
      hostelName: body.hostelName || 'Hostel BS13',
      roomNumber: body.roomNumber || 'B-811',
      leaveType: body.leaveType || 'Home Visit',
      departureDate: body.departureDate,
      departureTime: body.departureTime || '10:00 AM',
      returnDate: body.returnDate,
      returnTime: body.returnTime || '08:00 PM',
      reason: body.reason || '',
      destination: body.destination || 'Home Town',
      emergencyContact: body.emergencyContact || '+91 98112 11002',
      status: 'Pending',
      appliedAt: new Date().toLocaleString(),
      approvedBy: null,
      remarks: 'Awaiting Warden verification'
    };
    await Leave.create(newLeave);
    return { status: 201, data: newLeave };
  }

  const leaveCancelMatch = pathname.match(/^\/api\/leaves\/([^/]+)\/cancel$/);
  if (method === 'PATCH' && leaveCancelMatch) {
    const id = decodeURIComponent(leaveCancelMatch[1]);
    const updated = await Leave.findOneAndUpdate(
      { id },
      { $set: { status: 'Cancelled' } },
      { new: true, projection: PROJECTION }
    ).lean();
    return updated ? { status: 200, data: updated } : { status: 404, data: { error: 'Leave not found' } };
  }

  const leaveStatusMatch = pathname.match(/^\/api\/leaves\/([^/]+)\/status$/);
  if (method === 'PATCH' && leaveStatusMatch) {
    const id = decodeURIComponent(leaveStatusMatch[1]);
    const existing = await Leave.findOne({ id }, PROJECTION).lean();
    if (!existing) return { status: 404, data: { error: 'Leave not found' } };
    const status = body.status;
    const remarks = body.remarks || existing.remarks;
    const approvedBy = status === 'Approved' ? 'Dr. Rajesh Kumar (Warden)' : null;
    const updated = await Leave.findOneAndUpdate(
      { id },
      { $set: { status, remarks, approvedBy } },
      { new: true, projection: PROJECTION }
    ).lean();
    return { status: 200, data: updated };
  }

  // --- Room Transfers ---
  if (method === 'GET' && pathname === '/api/transfers') {
    return { status: 200, data: await RoomTransfer.find({}, PROJECTION).sort({ appliedDate: -1, id: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/transfers') {
    const count = await RoomTransfer.countDocuments();
    const newTransfer = {
      id: body.id || 'trf-' + (300 + count + 1),
      initiatorStudentId: body.initiatorStudentId || 'std-12400002',
      initiatorName: body.initiatorName || 'L Jithesh',
      initiatorRollNo: body.initiatorRollNo || '12400002',
      initiatorCurrentRoom: body.initiatorCurrentRoom || 'B-811',
      initiatorCurrentHostel: body.initiatorCurrentHostel || 'Hostel BS13',
      partnerStudentId: body.partnerStudentId || 'std-12400004',
      partnerName: body.partnerName || 'Arjun Kapoor',
      partnerRollNo: body.partnerRollNo || '12400004',
      partnerCurrentRoom: body.partnerCurrentRoom || 'B-102',
      partnerCurrentHostel: body.partnerCurrentHostel || 'Hostel BS13',
      reason: body.reason || 'Mutual shifting request for academic proximity.',
      mutualConsentStatus: 'Pending',
      policyValidation: body.policyValidation || {
        passed: true,
        checks: [
          { rule: 'Same Hostel Gender Policy', status: 'Passed' },
          { rule: 'Room Rent Fee Parity', status: 'Passed (No fee discrepancy)' },
          { rule: 'Minimum 1 Semester Tenure Completed', status: 'Passed' },
          { rule: 'No Outstanding Disciplinary Actions', status: 'Passed' }
        ]
      },
      wardenApprovalStatus: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0],
      wardenRemarks: 'Awaiting mutual student consent before warden inspection.'
    };
    await RoomTransfer.create(newTransfer);
    await insertAuditLog({
      action: 'Room Shift Initiated',
      target: `Swap Partner: ${newTransfer.partnerName}`,
      previousStatus: 'None',
      updatedStatus: 'Pending Consent',
      reason: newTransfer.reason,
      user: 'Current Student',
      role: 'Student'
    });
    return { status: 201, data: newTransfer };
  }

  const transferRespondMatch = pathname.match(/^\/api\/transfers\/([^/]+)\/respond$/);
  if (method === 'PATCH' && transferRespondMatch) {
    const id = decodeURIComponent(transferRespondMatch[1]);
    const status = body.status;
    const wardenRemarks =
      status === 'Accepted'
        ? 'Mutual consent verified. Forwarded to Warden committee for final allocation.'
        : 'Declined by peer student.';
    const updated = await RoomTransfer.findOneAndUpdate(
      { id },
      { $set: { mutualConsentStatus: status, wardenRemarks } },
      { new: true, projection: PROJECTION }
    ).lean();
    return updated ? { status: 200, data: updated } : { status: 404, data: { error: 'Transfer not found' } };
  }

  const transferStatusMatch = pathname.match(/^\/api\/transfers\/([^/]+)\/status$/);
  if (method === 'PATCH' && transferStatusMatch) {
    const id = decodeURIComponent(transferStatusMatch[1]);
    const existing = await RoomTransfer.findOne({ id }, PROJECTION).lean();
    if (!existing) return { status: 404, data: { error: 'Transfer not found' } };
    const status = body.status;
    const wardenRemarks = body.remarks || existing.wardenRemarks;
    const updated = await RoomTransfer.findOneAndUpdate(
      { id },
      { $set: { wardenApprovalStatus: status, wardenRemarks } },
      { new: true, projection: PROJECTION }
    ).lean();
    await insertAuditLog({
      action: 'Room Transfer Reviewed',
      target: `Transfer #${id}`,
      previousStatus: existing.wardenApprovalStatus,
      updatedStatus: status,
      reason: wardenRemarks || `Warden status ${status}`,
      user: 'Dr. Rajesh Kumar',
      role: 'Warden'
    });
    return { status: 200, data: updated };
  }

  const transferDeleteMatch = pathname.match(/^\/api\/transfers\/([^/]+)$/);
  if (method === 'DELETE' && transferDeleteMatch) {
    const id = decodeURIComponent(transferDeleteMatch[1]);
    await RoomTransfer.deleteOne({ id });
    return { status: 200, data: { deleted: true, id } };
  }

  // --- Complaints ---
  if (method === 'GET' && pathname === '/api/complaints') {
    return { status: 200, data: await Complaint.find({}, PROJECTION).sort({ id: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/complaints') {
    const count = await Complaint.countDocuments();
    const nowStr =
      new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
      ', ' +
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newComplaint = {
      id: body.id || 'cmp-' + (400 + count + 1),
      studentId: body.studentId || 'std-12400002',
      studentName: body.studentName || 'L Jithesh',
      rollNo: body.rollNo || '12400002',
      hostelName: body.hostelName || 'Hostel BS13',
      roomNumber: body.roomNumber || 'B-811',
      specificLocation: body.specificLocation || 'General Room Area',
      category: body.category || 'Electrical',
      priority: body.priority || 'Medium',
      title: body.title,
      description: body.description || '',
      photoUrl: body.photoUrl || null,
      preferredSlot: body.preferredSlot || 'Morning (09:00 AM - 12:00 PM)',
      entryConsentWithGuard: body.entryConsentWithGuard !== undefined ? !!body.entryConsentWithGuard : true,
      status: 'Submitted',
      assignedStaff: 'Unassigned',
      assignedStaffContact: null,
      rating: null,
      feedback: null,
      createdAt: nowStr,
      updatedAt: nowStr,
      updates: [
        {
          timestamp: nowStr,
          author: `${body.studentName || 'L Jithesh'} (Resident)`,
          note: 'Complaint logged into maintenance queue.'
        }
      ]
    };
    await Complaint.create(newComplaint);
    await insertAuditLog({
      action: 'Maintenance Complaint Raised',
      target: `Ticket #${newComplaint.id} (${newComplaint.category})`,
      previousStatus: 'None',
      updatedStatus: 'Submitted',
      reason: newComplaint.title,
      user: newComplaint.studentName,
      role: 'Student'
    });
    return { status: 201, data: newComplaint };
  }

  const complaintStatusMatch = pathname.match(/^\/api\/complaints\/([^/]+)\/status$/);
  if (method === 'PATCH' && complaintStatusMatch) {
    const id = decodeURIComponent(complaintStatusMatch[1]);
    const existing = await Complaint.findOne({ id }, PROJECTION).lean();
    if (!existing) return { status: 404, data: { error: 'Complaint not found' } };

    const nowStr =
      new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
      ', ' +
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const updates = [...(existing.updates || [])];
    if (body.note) {
      updates.push({ timestamp: nowStr, author: 'Warden Office', note: body.note });
    }
    const status = body.status || existing.status;
    const assignedStaff = body.assignedStaff !== undefined ? body.assignedStaff : existing.assignedStaff;
    const assignedStaffContact = body.assignedStaffContact !== undefined ? body.assignedStaffContact : existing.assignedStaffContact;

    const updated = await Complaint.findOneAndUpdate(
      { id },
      { $set: { status, assignedStaff, assignedStaffContact, updatedAt: nowStr, updates } },
      { new: true, projection: PROJECTION }
    ).lean();

    await insertAuditLog({
      action: 'Complaint Status Updated',
      target: `Ticket #${id}`,
      previousStatus: existing.status,
      updatedStatus: status,
      reason: body.note || `Status changed to ${status}`,
      user: 'Dr. Rajesh Kumar',
      role: 'Warden'
    });
    return { status: 200, data: updated };
  }

  const complaintRatingMatch = pathname.match(/^\/api\/complaints\/([^/]+)\/rating$/);
  if (method === 'POST' && complaintRatingMatch) {
    const id = decodeURIComponent(complaintRatingMatch[1]);
    const updated = await Complaint.findOneAndUpdate(
      { id },
      { $set: { rating: body.rating, feedback: body.feedback || '' } },
      { new: true, projection: PROJECTION }
    ).lean();
    return updated ? { status: 200, data: updated } : { status: 404, data: { error: 'Complaint not found' } };
  }

  const complaintNotesMatch = pathname.match(/^\/api\/complaints\/([^/]+)\/notes$/);
  if (method === 'POST' && complaintNotesMatch) {
    const id = decodeURIComponent(complaintNotesMatch[1]);
    const nowStr =
      new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
      ', ' +
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const updated = await Complaint.findOneAndUpdate(
      { id },
      {
        $set: { updatedAt: nowStr },
        $push: { updates: { timestamp: nowStr, author: body.author || 'Resident', note: body.note } }
      },
      { new: true, projection: PROJECTION }
    ).lean();
    return updated ? { status: 200, data: updated } : { status: 404, data: { error: 'Complaint not found' } };
  }

  const complaintDeleteMatch = pathname.match(/^\/api\/complaints\/([^/]+)$/);
  if (method === 'DELETE' && complaintDeleteMatch) {
    const id = decodeURIComponent(complaintDeleteMatch[1]);
    await Complaint.deleteOne({ id });
    return { status: 200, data: { deleted: true, id } };
  }

  // --- Wardens & Appointments ---
  if (method === 'GET' && pathname === '/api/wardens') {
    return { status: 200, data: await Warden.find({}, PROJECTION).lean() };
  }

  // POST /api/wardens - Create Warden with 4-digit UID
  if (method === 'POST' && pathname === '/api/wardens') {
    const { name, designation, department, assignedHostelName, phone, emergencyPhone, email, initialPassword } = body;

    // Generate 4-digit UID for Warden
    const existing = await Warden.find({}, { id: 1, _id: 0 }).lean();
    const existingUids = existing.map(w => String(w.id));
    let uid = '';
    do {
      uid = String(Math.floor(1000 + Math.random() * 9000));
    } while (existingUids.includes(uid));

    const defaultPwd = initialPassword || `Warden@${uid}`;
    const newWarden = {
      id: uid,
      name: name || 'New Warden',
      designation: designation || 'Assistant Warden',
      department: department || 'Student Welfare & Discipline',
      assignedHostelName: assignedHostelName || 'Hostel BS13',
      phone: phone || '+91 98765 43200',
      emergencyPhone: emergencyPhone || '+91 98765 43299',
      email: email || `warden.${uid}@university.edu`,
      password: defaultPwd,
      status: 'Available in Office',
      officeLocation: 'Block B, Ground Floor, Room G-02',
      officeHours: '4:00 PM - 7:00 PM (Mon-Fri)'
    };

    await Warden.create(newWarden);
    await insertAuditLog({
      action: 'Warden Appointed',
      target: `Warden UID: ${uid} (${newWarden.name})`,
      previousStatus: 'None',
      updatedStatus: 'Appointed',
      reason: `Assigned 4-digit UID: ${uid}`,
      user: 'Administrator',
      role: 'admin'
    });

    return {
      status: 201,
      data: {
        success: true,
        uid: newWarden.id,
        password: defaultPwd,
        warden: newWarden
      }
    };
  }

  const wardenIdMatch = pathname.match(/^\/api\/wardens\/([^/]+)$/);
  if (method === 'PUT' && wardenIdMatch) {
    const id = decodeURIComponent(wardenIdMatch[1]);
    const updated = await Warden.findOneAndUpdate(
      { id },
      { $set: body },
      { new: true, projection: PROJECTION }
    ).lean();
    if (!updated) return { status: 404, data: { error: 'Warden not found' } };
    await insertAuditLog({
      action: 'Warden Profile Updated',
      target: `Warden ID: ${id}`,
      previousStatus: 'Active',
      updatedStatus: 'Updated',
      reason: 'Administrative details modified',
      user: 'Admin',
      role: 'Admin'
    });
    return { status: 200, data: updated };
  }

  if (method === 'GET' && pathname === '/api/appointments') {
    return { status: 200, data: await Appointment.find({}, PROJECTION).sort({ id: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/appointments') {
    const count = await Appointment.countDocuments();
    const newApt = {
      id: body.id || 'apt-' + (100 + count + 1),
      studentId: body.studentId || 'std-12400002',
      studentName: body.studentName || 'L Jithesh',
      rollNo: body.rollNo || '12400002',
      wardenId: body.wardenId || 'wrd-1',
      wardenName: body.wardenName || 'Dr. Rajesh Kumar',
      hostelName: body.hostelName || 'Hostel BS13',
      date: body.date,
      timeSlot: body.timeSlot,
      purpose: body.purpose,
      status: 'Confirmed',
      meetingLocation: body.meetingLocation || 'Warden Office, Block B, Room G-02',
      studentNotes: body.studentNotes || '',
      wardenRemarks: 'Slot confirmed. Please carry university ID card.'
    };
    await Appointment.create(newApt);
    return { status: 201, data: newApt };
  }

  const aptCancelMatch = pathname.match(/^\/api\/appointments\/([^/]+)\/cancel$/);
  if (method === 'PATCH' && aptCancelMatch) {
    const id = decodeURIComponent(aptCancelMatch[1]);
    const updated = await Appointment.findOneAndUpdate(
      { id },
      { $set: { status: 'Cancelled' } },
      { new: true, projection: PROJECTION }
    ).lean();
    return updated ? { status: 200, data: updated } : { status: 404, data: { error: 'Appointment not found' } };
  }

  // --- Visitors ---
  if (method === 'GET' && pathname === '/api/visitors') {
    return { status: 200, data: await Visitor.find({}, PROJECTION).sort({ id: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/visitors') {
    const count = await Visitor.countDocuments();
    const newVisitor = {
      id: body.id || 'vis-' + (700 + count + 1),
      visitorName: body.visitorName,
      contactNumber: body.contactNumber || '',
      relation: body.relation || 'Parent',
      studentId: body.studentId || 'std-12400002',
      studentName: body.studentName || 'L Jithesh',
      rollNo: body.rollNo || '12400002',
      hostelName: body.hostelName || 'Hostel BS13',
      roomNumber: body.roomNumber || 'B-811',
      purpose: body.purpose || 'Personal visit',
      idProofType: body.idProofType || 'Aadhaar Card',
      idProofNumber: body.idProofNumber || 'XXXX-XXXX-8921',
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      checkInDate: new Date().toISOString().split('T')[0],
      checkOutTime: null,
      status: 'Checked In',
      gatePassNumber: 'VIS-PASS-' + Math.floor(1000 + Math.random() * 9000),
      wardenApproval: 'Granted by Duty Caretaker',
      guardName: body.guardName || 'Duty Gate Guard'
    };
    await Visitor.create(newVisitor);
    await insertAuditLog({
      action: 'Visitor Checked In',
      target: `Pass #${newVisitor.gatePassNumber} (${newVisitor.visitorName})`,
      previousStatus: 'None',
      updatedStatus: 'Checked In',
      reason: `Visiting ${newVisitor.studentName}`,
      user: 'Dr. Rajesh Kumar',
      role: 'Warden'
    });
    return { status: 201, data: newVisitor };
  }

  const visitorCheckoutMatch = pathname.match(/^\/api\/visitors\/([^/]+)\/checkout$/);
  if (method === 'PATCH' && visitorCheckoutMatch) {
    const id = decodeURIComponent(visitorCheckoutMatch[1]);
    const checkOutTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const updated = await Visitor.findOneAndUpdate(
      { id },
      { $set: { status: 'Checked Out', checkOutTime } },
      { new: true, projection: PROJECTION }
    ).lean();
    return updated ? { status: 200, data: updated } : { status: 404, data: { error: 'Visitor not found' } };
  }

  // --- Announcements ---
  if (method === 'GET' && pathname === '/api/announcements') {
    return { status: 200, data: await Announcement.find({}, PROJECTION).sort({ pinned: -1, date: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/announcements') {
    const count = await Announcement.countDocuments();
    const newAnn = {
      id: body.id || 'ann-' + (600 + count + 1),
      title: body.title,
      category: body.category || 'Notice',
      targetHostel: body.targetHostel || 'Hostel BS13',
      date: new Date().toISOString().split('T')[0],
      author: body.author || 'Dr. Rajesh Kumar (Chief Warden)',
      pinned: !!body.pinned,
      content: body.content
    };
    await Announcement.create(newAnn);
    await insertAuditLog({
      action: 'Announcement Published',
      target: `Notice #${newAnn.id} (${newAnn.title})`,
      previousStatus: 'Draft',
      updatedStatus: 'Published',
      reason: 'Broadcast to hostel residents',
      user: 'Dr. Rajesh Kumar',
      role: 'Warden'
    });
    return { status: 201, data: newAnn };
  }

  // --- Payments ---
  if (method === 'GET' && pathname === '/api/payments') {
    return { status: 200, data: await Payment.find({}, PROJECTION).sort({ id: 1 }).lean() };
  }

  const payMatch = pathname.match(/^\/api\/payments\/([^/]+)\/pay$/);
  if (method === 'POST' && payMatch) {
    const id = decodeURIComponent(payMatch[1]);
    const existing = await Payment.findOne({ id }, PROJECTION).lean();
    if (!existing) return { status: 404, data: { error: 'Invoice not found' } };
    const txnId = 'TXN' + Math.floor(100000000000 + Math.random() * 900000000000);
    const paymentDate = new Date().toISOString().split('T')[0];
    const updated = await Payment.findOneAndUpdate(
      { id },
      {
        $set: {
          status: 'Paid',
          paidAmount: existing.totalAmount,
          pendingAmount: 0,
          paymentDate,
          paymentMethod: 'UPI Simulated Gateway (Instant)',
          transactionId: txnId
        }
      },
      { new: true, projection: PROJECTION }
    ).lean();
    return { status: 200, data: updated };
  }

  // --- Policies ---
  if (method === 'GET' && pathname === '/api/policies') {
    const doc = await Policy.findOne({ id: 'default' }, PROJECTION).lean();
    return { status: 200, data: doc?.data || {} };
  }

  if (method === 'PUT' && pathname === '/api/policies') {
    await Policy.findOneAndUpdate(
      { id: 'default' },
      { id: 'default', data: body },
      { upsert: true }
    );
    return { status: 200, data: body };
  }

  // --- Audit Logs ---
  if (method === 'GET' && pathname === '/api/audit-logs') {
    return { status: 200, data: await AuditLog.find({}, PROJECTION).sort({ createdAt: -1, id: -1 }).lean() };
  }

  if (method === 'POST' && pathname === '/api/audit-logs') {
    const log = await insertAuditLog(body);
    return { status: 201, data: log };
  }

  // --- Notifications ---
  if (method === 'GET' && pathname === '/api/notifications') {
    return { status: 200, data: await Notification.find({}, PROJECTION).sort({ id: 1 }).lean() };
  }

  const notifReadMatch = pathname.match(/^\/api\/notifications\/([^/]+)\/read$/);
  if (method === 'PATCH' && notifReadMatch) {
    const id = decodeURIComponent(notifReadMatch[1]);
    await Notification.updateOne({ id }, { $set: { read: true } });
    return { status: 200, data: { id, read: true } };
  }

  if (method === 'DELETE' && pathname === '/api/notifications') {
    await Notification.deleteMany({});
    return { status: 200, data: { cleared: true } };
  }

  // --- Factory Reset ---
  if (method === 'POST' && pathname === '/api/admin/reset') {
    const result = await seedDatabase({ force: true });
    return { status: 200, data: { reset: true, ...result } };
  }

  return { status: 404, unhandled: true, data: { error: `Route not found: ${method} ${pathname}` } };
}
