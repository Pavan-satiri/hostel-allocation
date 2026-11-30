import mongoose from 'mongoose';

const baseOptions = {
  timestamps: true,
  versionKey: false
};

const userSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    username: { type: String, index: true },
    email: { type: String, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['student', 'warden', 'admin'], required: true },
    name: { type: String, required: true },
    avatar: String,
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  baseOptions
);

const hostelSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    description: String,
    totalRooms: { type: Number, default: 0 },
    totalBeds: { type: Number, default: 0 },
    occupiedBeds: { type: Number, default: 0 },
    wardenName: String,
    wardenPhone: String,
    wardenEmail: String,
    officeLocation: String,
    officeHours: String,
    blocks: { type: [mongoose.Schema.Types.Mixed], default: [] },
    facilities: { type: [String], default: [] },
    image: String,
    feePerSemester: { type: Number, default: 0 }
  },
  baseOptions
);

const roomSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    hostelId: { type: String, required: true, index: true },
    hostelName: { type: String, required: true },
    block: { type: String, required: true },
    floor: { type: Number, required: true },
    roomNumber: { type: String, required: true },
    roomType: { type: String, required: true },
    capacity: { type: Number, required: true },
    occupiedBeds: { type: Number, default: 0 },
    availableBeds: { type: Number, default: 0 },
    status: { type: String, required: true },
    ac: { type: Boolean, default: false },
    attachedWashroom: { type: Boolean, default: false },
    facilities: { type: [String], default: [] },
    occupants: { type: [mongoose.Schema.Types.Mixed], default: [] }
  },
  baseOptions
);

const studentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    regNo: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    gender: { type: String, default: 'Male' },
    department: String,
    degree: String,
    year: String,
    cgpa: { type: Number, default: 0 },
    hostelId: String,
    hostelName: String,
    block: String,
    floor: Number,
    room: String,
    bed: String,
    phone: String,
    password: { type: String, default: '' },
    homeTown: String,
    distanceKm: { type: Number, default: 0 },
    avatar: String,
    personalityType: String,
    testCompleted: { type: Boolean, default: false },
    lastAssessmentDate: String
  },
  baseOptions
);

const compatibilityAnswerSchema = new mongoose.Schema(
  {
    regNo: { type: String, required: true, unique: true },
    answers: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  baseOptions
);

const compatibilityHistorySchema = new mongoose.Schema(
  {
    regNo: { type: String, required: true, index: true },
    timestamp: { type: String, required: true },
    personalityTendency: String,
    score: Number,
    answersCount: Number
  },
  baseOptions
);

const applicationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    studentId: { type: String, required: true },
    studentName: { type: String, required: true },
    rollNo: { type: String, required: true, index: true },
    department: String,
    year: String,
    cgpa: Number,
    distanceFromHomeKm: Number,
    preferredHostelId: String,
    preferredHostelName: String,
    preferredBlock: String,
    preferredFloor: Number,
    preferredRoomType: String,
    sharingPreference: String,
    acPreference: String,
    pwdOrSpecialNeed: { type: Boolean, default: false },
    specialRemarks: String,
    submissionDate: { type: String, required: true },
    status: { type: String, required: true },
    allocatedRoom: { type: String, default: null },
    allocatedBed: { type: String, default: null },
    priorityScore: { type: Number, default: 0 },
    wardenRemarks: String
  },
  baseOptions
);

const leaveSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    studentId: { type: String, required: true },
    studentName: { type: String, required: true },
    rollNo: { type: String, required: true, index: true },
    hostelName: String,
    roomNumber: String,
    leaveType: { type: String, required: true },
    departureDate: { type: String, required: true },
    departureTime: String,
    returnDate: { type: String, required: true },
    returnTime: String,
    reason: String,
    destination: String,
    emergencyContact: String,
    status: { type: String, required: true },
    appliedAt: String,
    approvedBy: { type: String, default: null },
    remarks: String
  },
  baseOptions
);

const roomTransferSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    initiatorStudentId: { type: String, required: true },
    initiatorName: { type: String, required: true },
    initiatorRollNo: { type: String, required: true },
    initiatorCurrentRoom: String,
    initiatorCurrentHostel: String,
    partnerStudentId: { type: String, required: true },
    partnerName: { type: String, required: true },
    partnerRollNo: { type: String, required: true },
    partnerCurrentRoom: String,
    partnerCurrentHostel: String,
    reason: String,
    mutualConsentStatus: { type: String, required: true },
    policyValidation: { type: mongoose.Schema.Types.Mixed, default: {} },
    wardenApprovalStatus: { type: String, required: true },
    appliedDate: { type: String, required: true },
    wardenRemarks: String
  },
  baseOptions
);

const complaintSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    studentId: { type: String, required: true },
    studentName: { type: String, required: true },
    rollNo: { type: String, required: true, index: true },
    hostelName: String,
    roomNumber: String,
    specificLocation: String,
    category: { type: String, required: true },
    priority: { type: String, required: true },
    title: { type: String, required: true },
    description: String,
    photoUrl: { type: String, default: null },
    status: { type: String, required: true },
    assignedStaff: String,
    assignedStaffContact: { type: String, default: null },
    preferredSlot: String,
    entryConsentWithGuard: { type: Boolean, default: true },
    rating: { type: Number, default: null },
    feedback: { type: String, default: null },
    createdAt: String,
    updatedAt: String,
    updates: { type: [mongoose.Schema.Types.Mixed], default: [] }
  },
  baseOptions
);

const paymentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    studentId: { type: String, required: true },
    rollNo: { type: String, required: true, index: true },
    studentName: { type: String, required: true },
    invoiceNumber: { type: String, required: true, unique: true },
    academicTerm: String,
    hostelName: String,
    roomNumber: String,
    totalAmount: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    pendingAmount: { type: Number, default: 0 },
    dueDate: String,
    paymentDate: { type: String, default: null },
    status: { type: String, required: true },
    paymentMethod: { type: String, default: null },
    transactionId: { type: String, default: null },
    breakdown: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  baseOptions
);

const announcementSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    targetHostel: String,
    date: { type: String, required: true },
    author: String,
    pinned: { type: Boolean, default: false },
    content: { type: String, required: true }
  },
  baseOptions
);

const visitorSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    visitorName: { type: String, required: true },
    contactNumber: String,
    relation: String,
    studentId: String,
    studentName: String,
    rollNo: String,
    hostelName: String,
    roomNumber: String,
    purpose: String,
    idProofType: String,
    idProofNumber: String,
    checkInTime: String,
    checkInDate: String,
    checkOutTime: { type: String, default: null },
    status: { type: String, required: true },
    gatePassNumber: String,
    wardenApproval: String,
    guardName: String
  },
  baseOptions
);

const wardenSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    designation: String,
    department: String,
    role: String,
    gender: String,
    assignedHostelId: String,
    assignedHostelName: String,
    hostelType: String,
    assignedBlocks: { type: [String], default: [] },
    totalResidentsSupervised: { type: Number, default: 0 },
    email: String,
    alternateEmail: String,
    phone: String,
    emergencyPhone: String,
    intercom: String,
    officeLocation: String,
    officeHours: String,
    weekendHours: String,
    status: String,
    qualifications: String,
    experience: String,
    avatar: String,
    bio: String,
    jurisdiction: { type: [String], default: [] },
    assistantWardens: { type: [mongoose.Schema.Types.Mixed], default: [] }
  },
  baseOptions
);

const appointmentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    studentId: { type: String, required: true },
    studentName: { type: String, required: true },
    rollNo: { type: String, required: true },
    wardenId: { type: String, required: true },
    wardenName: { type: String, required: true },
    hostelName: String,
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    purpose: { type: String, required: true },
    status: { type: String, required: true },
    meetingLocation: String,
    studentNotes: String,
    wardenRemarks: String
  },
  baseOptions
);

const policySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  baseOptions
);

const auditLogSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    timestamp: { type: String, required: true },
    user: { type: String, required: true },
    role: { type: String, required: true },
    action: { type: String, required: true },
    target: { type: String, required: true },
    previousStatus: String,
    updatedStatus: String,
    reason: String
  },
  baseOptions
);

const notificationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    time: { type: String, required: true },
    read: { type: Boolean, default: false },
    type: { type: String, default: 'info' }
  },
  baseOptions
);

export const User = mongoose.model('User', userSchema);
export const Hostel = mongoose.model('Hostel', hostelSchema);
export const Room = mongoose.model('Room', roomSchema);
export const Student = mongoose.model('Student', studentSchema);
export const CompatibilityAnswer = mongoose.model('CompatibilityAnswer', compatibilityAnswerSchema);
export const CompatibilityHistory = mongoose.model('CompatibilityHistory', compatibilityHistorySchema);
export const Application = mongoose.model('Application', applicationSchema);
export const Leave = mongoose.model('Leave', leaveSchema);
export const RoomTransfer = mongoose.model('RoomTransfer', roomTransferSchema);
export const Complaint = mongoose.model('Complaint', complaintSchema);
export const Payment = mongoose.model('Payment', paymentSchema);
export const Announcement = mongoose.model('Announcement', announcementSchema);
export const Visitor = mongoose.model('Visitor', visitorSchema);
export const Warden = mongoose.model('Warden', wardenSchema);
export const Appointment = mongoose.model('Appointment', appointmentSchema);
export const Policy = mongoose.model('Policy', policySchema);
export const AuditLog = mongoose.model('AuditLog', auditLogSchema);
export const Notification = mongoose.model('Notification', notificationSchema);
