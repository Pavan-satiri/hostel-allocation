// src/data/mockData.js
// Single source of truth for mock data across Student, Warden, and Admin Portals

export const INITIAL_HOSTELS = [
  {
    id: 'hostel-1',
    name: 'Hostel BS13',
    code: 'BS13',
    type: 'Boys',
    description: 'Lovely Professional University premier boys residence equipped with modern study halls, sports arenas, high-speed Wi-Fi, and 24/7 security.',
    totalRooms: 120,
    totalBeds: 260,
    occupiedBeds: 218,
    wardenName: 'Dr. Rajesh Kumar',
    wardenPhone: '+91 98765 43210',
    wardenEmail: 'warden.bs13@lpu.in',
    officeLocation: 'Block B, Ground Floor, Room G-02',
    officeHours: '4:00 PM - 7:00 PM (Mon-Fri)',
    blocks: [
      { id: 'blk-A', name: 'Block A', floors: 8, roomsPerFloor: 15, totalRooms: 60 },
      { id: 'blk-B', name: 'Block B', floors: 8, roomsPerFloor: 15, totalRooms: 60 },
    ],
    facilities: ['High-speed Wi-Fi', '24/7 Power Backup', 'Common Room with TV', 'Table Tennis & Gym', 'Solar Water Heaters', 'Laundry Facility'],
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
    feePerSemester: 48000
  },
  {
    id: 'hostel-2',
    name: 'Nilgiri Hall of Residence',
    code: 'NHR',
    type: 'Girls',
    description: 'Spacious girls residence featuring landscaped courtyard, digital security access, and reading lounges on every floor.',
    totalRooms: 90,
    totalBeds: 210,
    occupiedBeds: 185,
    wardenName: 'Dr. Sunita Mukherjee',
    wardenPhone: '+91 98765 43211',
    wardenEmail: 'warden.nilgiri@university.edu',
    officeLocation: 'Administrative Block, Nilgiri Wing 1',
    officeHours: '3:30 PM - 6:30 PM (Mon-Sat)',
    blocks: [
      { id: 'blk-X', name: 'Block X', floors: 3, roomsPerFloor: 10, totalRooms: 30 },
      { id: 'blk-Y', name: 'Block Y', floors: 3, roomsPerFloor: 10, totalRooms: 30 },
      { id: 'blk-Z', name: 'Block Z', floors: 3, roomsPerFloor: 10, totalRooms: 30 },
    ],
    facilities: ['Biometric Access', 'Wi-Fi & LAN', 'Study Pavilion', 'Fitness Center', 'Badminton Court', 'Cafeteria'],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
    feePerSemester: 50000
  },
  {
    id: 'hostel-3',
    name: 'Himalaya International Residence',
    code: 'HIR',
    type: 'Co-ed / International',
    description: 'State-of-the-art apartment-style hostel with dedicated international wing, en-suite bathrooms, and central climate control.',
    totalRooms: 60,
    totalBeds: 120,
    occupiedBeds: 96,
    wardenName: 'Prof. Amitava Ghosh',
    wardenPhone: '+91 98765 43212',
    wardenEmail: 'warden.himalaya@university.edu',
    officeLocation: 'Central Reception, HIR Ground Floor',
    officeHours: '10:00 AM - 1:00 PM, 4:00 PM - 6:00 PM',
    blocks: [
      { id: 'blk-N', name: 'North Wing', floors: 4, roomsPerFloor: 8, totalRooms: 32 },
      { id: 'blk-S', name: 'South Wing', floors: 4, roomsPerFloor: 7, totalRooms: 28 },
    ],
    facilities: ['Central AC', 'Attached Kitchenette', 'High-Speed Fiber', 'Elevators', 'Conference Hall', 'Multicuisine Diner'],
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80',
    feePerSemester: 72000
  }
];

export const INITIAL_ROOMS = [
  // Mandakini Block A Floor 1
  {
    id: 'room-101',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block A',
    floor: 1,
    roomNumber: 'A-101',
    roomType: 'Single',
    capacity: 1,
    occupiedBeds: 1,
    availableBeds: 0,
    status: 'occupied', // 'available' | 'occupied' | 'partially_occupied' | 'maintenance'
    ac: true,
    attachedWashroom: true,
    facilities: ['High-speed Wi-Fi', 'Attached Washroom', 'Air Conditioning', 'Study Table', 'Balcony'],
    occupants: [
      { id: 'std-3', name: 'Vikramaditya Roy', rollNo: '2023CSE089', bedNo: 'Bed 1' }
    ]
  },
  {
    id: 'room-102',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block A',
    floor: 1,
    roomNumber: 'A-102',
    roomType: 'Double',
    capacity: 2,
    occupiedBeds: 1,
    availableBeds: 1,
    status: 'partially_occupied',
    ac: false,
    attachedWashroom: false,
    facilities: ['Wi-Fi', 'Common Washroom', 'Study Desks', 'Steel Wardrobes'],
    occupants: [
      { id: 'std-4', name: 'Rohan Mehra', rollNo: '2023ECE045', bedNo: 'Bed 1' }
    ]
  },
  {
    id: 'room-103',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block A',
    floor: 1,
    roomNumber: 'A-103',
    roomType: 'Triple',
    capacity: 3,
    occupiedBeds: 0,
    availableBeds: 3,
    status: 'available',
    ac: false,
    attachedWashroom: true,
    facilities: ['Wi-Fi', 'Attached Washroom', 'Balcony', 'Reading Lights'],
    occupants: []
  },
  {
    id: 'room-104',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block A',
    floor: 1,
    roomNumber: 'A-104',
    roomType: 'Double',
    capacity: 2,
    occupiedBeds: 0,
    availableBeds: 0,
    status: 'maintenance',
    ac: true,
    attachedWashroom: true,
    facilities: ['Under Washroom Renovation & Painting'],
    occupants: []
  },
  // Mandakini Block A Floor 2 (Student Aryan is in A-204)
  {
    id: 'room-201',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block A',
    floor: 2,
    roomNumber: 'A-201',
    roomType: 'Single',
    capacity: 1,
    occupiedBeds: 0,
    availableBeds: 1,
    status: 'available',
    ac: true,
    attachedWashroom: true,
    facilities: ['Wi-Fi', 'Attached Washroom', 'AC', 'Study Table'],
    occupants: []
  },
  {
    id: 'room-202',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block A',
    floor: 2,
    roomNumber: 'A-202',
    roomType: 'Double',
    capacity: 2,
    occupiedBeds: 2,
    availableBeds: 0,
    status: 'occupied',
    ac: true,
    attachedWashroom: true,
    facilities: ['Wi-Fi', 'Attached Washroom', 'AC', 'Balcony'],
    occupants: [
      { id: 'std-5', name: 'Kabir Singhania', rollNo: '2023ME012', bedNo: 'Bed 1' },
      { id: 'std-6', name: 'Tanmay Bhatt', rollNo: '2023CS114', bedNo: 'Bed 2' }
    ]
  },
  {
    id: 'room-811',
    hostelId: 'hostel-1',
    hostelName: 'Hostel BS13',
    block: 'Block B',
    floor: 8,
    roomNumber: 'B-811',
    roomType: 'Double',
    capacity: 2,
    occupiedBeds: 2,
    availableBeds: 0,
    status: 'occupied',
    ac: true,
    attachedWashroom: true,
    facilities: ['High-speed Wi-Fi', 'Attached Washroom', 'Air Conditioning', 'Twin Ergonomic Chairs', 'East-facing Balcony'],
    occupants: [
      { id: 'std-1', name: 'Aryan Sharma', rollNo: '2022CSE042', bedNo: 'Bed A' },
      { id: 'std-2', name: 'Devendra K. Rao', rollNo: '2022CSE051', bedNo: 'Bed B' }
    ]
  },
  {
    id: 'room-205',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block A',
    floor: 2,
    roomNumber: 'A-205',
    roomType: 'Triple',
    capacity: 3,
    occupiedBeds: 2,
    availableBeds: 1,
    status: 'partially_occupied',
    ac: false,
    attachedWashroom: true,
    facilities: ['Wi-Fi', 'Attached Washroom', 'Balcony'],
    occupants: [
      { id: 'std-7', name: 'Naveen Jindal', rollNo: '2024CE022', bedNo: 'Bed 1' },
      { id: 'std-8', name: 'Mohit Chhabra', rollNo: '2024CE031', bedNo: 'Bed 2' }
    ]
  },
  // Mandakini Block B Floor 1 & 2
  {
    id: 'room-b101',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block B',
    floor: 1,
    roomNumber: 'B-101',
    roomType: 'Single',
    capacity: 1,
    occupiedBeds: 1,
    availableBeds: 0,
    status: 'occupied',
    ac: false,
    attachedWashroom: false,
    facilities: ['Wi-Fi', 'Study Table', 'Fan'],
    occupants: [
      { id: 'std-9', name: 'Prateek Joshi', rollNo: '2023EE019', bedNo: 'Bed 1' }
    ]
  },
  {
    id: 'room-b102',
    hostelId: 'hostel-1',
    hostelName: 'Mandakini Hall of Residence',
    block: 'Block B',
    floor: 1,
    roomNumber: 'B-102',
    roomType: 'Double',
    capacity: 2,
    occupiedBeds: 0,
    availableBeds: 2,
    status: 'available',
    ac: true,
    attachedWashroom: true,
    facilities: ['Wi-Fi', 'Attached Washroom', 'Air Conditioning', 'Spacious Desks'],
    occupants: []
  },
  // Nilgiri Hall Rooms
  {
    id: 'room-x101',
    hostelId: 'hostel-2',
    hostelName: 'Nilgiri Hall of Residence',
    block: 'Block X',
    floor: 1,
    roomNumber: 'X-101',
    roomType: 'Double',
    capacity: 2,
    occupiedBeds: 1,
    availableBeds: 1,
    status: 'partially_occupied',
    ac: true,
    attachedWashroom: true,
    facilities: ['Wi-Fi', 'Attached Washroom', 'AC', 'Security Alarmed'],
    occupants: [
      { id: 'std-10', name: 'Ananya Iyer', rollNo: '2022CSE018', bedNo: 'Bed 1' }
    ]
  },
  {
    id: 'room-x102',
    hostelId: 'hostel-2',
    hostelName: 'Nilgiri Hall of Residence',
    block: 'Block X',
    floor: 1,
    roomNumber: 'X-102',
    roomType: 'Single',
    capacity: 1,
    occupiedBeds: 0,
    availableBeds: 1,
    status: 'available',
    ac: true,
    attachedWashroom: true,
    facilities: ['Wi-Fi', 'Attached Washroom', 'AC', 'Courtyard View'],
    occupants: []
  }
];

export const MOCK_STUDENTS = [
  {
    id: 'std-1',
    name: 'Aryan Sharma',
    rollNo: '2022CSE042',
    email: 'aryan.sharma@university.edu',
    phone: '+91 98112 34567',
    gender: 'Male',
    department: 'Computer Science & Engineering',
    degree: 'B.Tech',
    year: '3rd Year (VI Semester)',
    cgpa: 9.12,
    distanceFromHomeKm: 1450,
    homeTown: 'Jaipur, Rajasthan',
    guardianName: 'Rajeev Sharma',
    guardianPhone: '+91 98112 99887',
    bloodGroup: 'B+',
    pwdStatus: false,
    currentHostelId: 'hostel-1',
    currentHostelName: 'Mandakini Hall of Residence',
    currentBlock: 'Block A',
    currentFloor: 2,
    currentRoomNumber: 'A-204',
    currentBedNumber: 'Bed A',
    checkInDate: '10 Aug 2024',
    // Roommate Compatibility Profile
    preferences: {
      sleepSchedule: 'Night Owl (1:00 AM - 8:30 AM)',
      sleepScheduleValue: 'night_owl',
      studyHabit: 'In-Room Quiet Study (Prefers pin-drop silence during exams)',
      studyHabitValue: 'quiet',
      cleanliness: 'High (Daily desk cleaning & tidy bed)',
      cleanlinessValue: 'high',
      noiseTolerance: 'Low (Uses noise-canceling headphones)',
      noiseToleranceValue: 'low',
      socialPreference: 'Moderate (Enjoys focused tech banter, no late house parties)',
      socialPreferenceValue: 'moderate',
      acTemperature: '24°C - 26°C with auto-timer',
      dietaryPreference: 'Vegetarian',
      sharingFlexibility: 'Comfortable with sharing common space respectfully'
    }
  },
  {
    id: 'std-2',
    name: 'Devendra K. Rao',
    rollNo: '2022CSE051',
    email: 'devendra.rao@university.edu',
    phone: '+91 98450 11223',
    gender: 'Male',
    department: 'Computer Science & Engineering',
    degree: 'B.Tech',
    year: '3rd Year (VI Semester)',
    cgpa: 8.74,
    distanceFromHomeKm: 820,
    homeTown: 'Hyderabad, Telangana',
    guardianName: 'K. V. Rao',
    guardianPhone: '+91 98450 88776',
    bloodGroup: 'O+',
    pwdStatus: false,
    currentHostelId: 'hostel-1',
    currentHostelName: 'Mandakini Hall of Residence',
    currentBlock: 'Block A',
    currentFloor: 2,
    currentRoomNumber: 'A-204',
    currentBedNumber: 'Bed B',
    checkInDate: '10 Aug 2024',
    preferences: {
      sleepSchedule: 'Night Owl (12:30 AM - 8:00 AM)',
      sleepScheduleValue: 'night_owl',
      studyHabit: 'In-Room Quiet Study',
      studyHabitValue: 'quiet',
      cleanliness: 'High (Very organized)',
      cleanlinessValue: 'high',
      noiseTolerance: 'Low to Medium',
      noiseToleranceValue: 'low',
      socialPreference: 'Moderate',
      socialPreferenceValue: 'moderate',
      acTemperature: '24°C',
      dietaryPreference: 'Non-Vegetarian',
      sharingFlexibility: 'Very cooperative'
    }
  },
  {
    id: 'std-3',
    name: 'Vikramaditya Roy',
    rollNo: '2023CSE089',
    email: 'vikram.roy@university.edu',
    phone: '+91 97331 44556',
    gender: 'Male',
    department: 'Computer Science & Engineering',
    degree: 'B.Tech',
    year: '2nd Year (IV Semester)',
    cgpa: 9.45,
    distanceFromHomeKm: 1850,
    homeTown: 'Kolkata, West Bengal',
    currentHostelId: 'hostel-1',
    currentHostelName: 'Mandakini Hall of Residence',
    currentBlock: 'Block A',
    currentFloor: 1,
    currentRoomNumber: 'A-101',
    currentBedNumber: 'Bed 1',
    preferences: {
      sleepSchedule: 'Early Bird (10:30 PM - 6:00 AM)',
      sleepScheduleValue: 'early_bird',
      studyHabit: 'Library Study & Early Morning Focus',
      studyHabitValue: 'library',
      cleanliness: 'High',
      cleanlinessValue: 'high',
      noiseTolerance: 'Low',
      noiseToleranceValue: 'low',
      socialPreference: 'Introverted',
      socialPreferenceValue: 'introvert',
      acTemperature: '25°C',
      dietaryPreference: 'Vegetarian'
    }
  },
  {
    id: 'std-4',
    name: 'Rohan Mehra',
    rollNo: '2023ECE045',
    email: 'rohan.mehra@university.edu',
    phone: '+91 99100 88771',
    gender: 'Male',
    department: 'Electronics & Communication',
    degree: 'B.Tech',
    year: '2nd Year (IV Semester)',
    cgpa: 7.92,
    distanceFromHomeKm: 650,
    homeTown: 'Chandigarh',
    currentHostelId: 'hostel-1',
    currentHostelName: 'Mandakini Hall of Residence',
    currentBlock: 'Block A',
    currentFloor: 1,
    currentRoomNumber: 'A-102',
    currentBedNumber: 'Bed 1',
    preferences: {
      sleepSchedule: 'Night Owl (2:00 AM - 9:30 AM)',
      sleepScheduleValue: 'night_owl',
      studyHabit: 'Group Study with background instrumental lo-fi music',
      studyHabitValue: 'group',
      cleanliness: 'Moderate',
      cleanlinessValue: 'moderate',
      noiseTolerance: 'High',
      noiseToleranceValue: 'high',
      socialPreference: 'Extrovert (Loves inviting peers for collaborative coding)',
      socialPreferenceValue: 'extrovert',
      acTemperature: '22°C',
      dietaryPreference: 'Any'
    }
  },
  {
    id: 'std-10',
    name: 'Ananya Iyer',
    rollNo: '2022CSE018',
    email: 'ananya.iyer@university.edu',
    phone: '+91 94441 22334',
    gender: 'Female',
    department: 'Computer Science & Engineering',
    degree: 'B.Tech',
    year: '3rd Year (VI Semester)',
    cgpa: 9.68,
    distanceFromHomeKm: 2100,
    homeTown: 'Chennai, Tamil Nadu',
    currentHostelId: 'hostel-2',
    currentHostelName: 'Nilgiri Hall of Residence',
    currentBlock: 'Block X',
    currentFloor: 1,
    currentRoomNumber: 'X-101',
    currentBedNumber: 'Bed 1',
    preferences: {
      sleepSchedule: 'Early Bird (11:00 PM - 6:30 AM)',
      sleepScheduleValue: 'early_bird',
      studyHabit: 'Quiet Desk Study',
      studyHabitValue: 'quiet',
      cleanliness: 'High',
      cleanlinessValue: 'high',
      noiseTolerance: 'Low',
      noiseToleranceValue: 'low',
      socialPreference: 'Moderate',
      socialPreferenceValue: 'moderate',
      acTemperature: '25°C',
      dietaryPreference: 'Vegetarian'
    }
  }
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'app-101',
    studentId: 'std-1',
    studentName: 'Aryan Sharma',
    rollNo: '2022CSE042',
    department: 'CSE',
    year: '3rd Year',
    cgpa: 9.12,
    distanceFromHomeKm: 1450,
    preferredHostelId: 'hostel-1',
    preferredHostelName: 'Mandakini Hall of Residence',
    preferredBlock: 'Block A',
    preferredFloor: 2,
    preferredRoomType: 'Double',
    sharingPreference: 'Double Sharing',
    acPreference: 'AC Room Required',
    pwdOrSpecialNeed: false,
    specialRemarks: 'Prefers quiet floor facing the eastern garden; allergic to heavy room scents.',
    submissionDate: '2026-10-15',
    status: 'Approved', // 'Submitted' | 'Under Review' | 'Draft Allocated' | 'Approved' | 'Rejected'
    allocatedRoom: 'A-204',
    allocatedBed: 'Bed A',
    priorityScore: 88.5,
    wardenRemarks: 'Eligible by CGPA and home distance. Room A-204 allocated with preferred roommate compatibility.'
  },
  {
    id: 'app-102',
    studentId: 'std-4',
    studentName: 'Rohan Mehra',
    rollNo: '2023ECE045',
    department: 'ECE',
    year: '2nd Year',
    cgpa: 7.92,
    distanceFromHomeKm: 650,
    preferredHostelId: 'hostel-1',
    preferredHostelName: 'Mandakini Hall of Residence',
    preferredBlock: 'Block B',
    preferredFloor: 1,
    preferredRoomType: 'Double',
    sharingPreference: 'Double Sharing',
    acPreference: 'Non-AC',
    pwdOrSpecialNeed: false,
    specialRemarks: 'Requests ground floor or 1st floor.',
    submissionDate: '2026-10-20',
    status: 'Under Review',
    allocatedRoom: null,
    priorityScore: 68.2,
    wardenRemarks: 'Verification of local address pending.'
  },
  {
    id: 'app-103',
    studentId: 'std-3',
    studentName: 'Vikramaditya Roy',
    rollNo: '2023CSE089',
    department: 'CSE',
    year: '2nd Year',
    cgpa: 9.45,
    distanceFromHomeKm: 1850,
    preferredHostelId: 'hostel-1',
    preferredHostelName: 'Mandakini Hall of Residence',
    preferredBlock: 'Block A',
    preferredFloor: 1,
    preferredRoomType: 'Single',
    sharingPreference: 'Single Occupancy',
    acPreference: 'AC Room Required',
    pwdOrSpecialNeed: false,
    specialRemarks: 'High CGPA single room applicant.',
    submissionDate: '2026-10-18',
    status: 'Approved',
    allocatedRoom: 'A-101',
    allocatedBed: 'Bed 1',
    priorityScore: 94.0,
    wardenRemarks: 'Single room allocated under merit quota.'
  },
  {
    id: 'app-104',
    studentId: 'std-11',
    studentName: 'Siddharth Varma',
    rollNo: '2024CSE015',
    department: 'CSE',
    year: '1st Year',
    cgpa: 8.40,
    distanceFromHomeKm: 1200,
    preferredHostelId: 'hostel-1',
    preferredHostelName: 'Mandakini Hall of Residence',
    preferredBlock: 'Block B',
    preferredFloor: 2,
    preferredRoomType: 'Triple',
    sharingPreference: 'Triple Sharing',
    acPreference: 'Non-AC',
    pwdOrSpecialNeed: false,
    specialRemarks: 'Freshman applicant.',
    submissionDate: '2026-10-22',
    status: 'Draft Allocated',
    allocatedRoom: 'B-205',
    allocatedBed: 'Bed 3',
    priorityScore: 74.8,
    wardenRemarks: 'Pending batch publishing.'
  }
];

export const INITIAL_ROOMMATE_SUGGESTIONS = [
  {
    id: 'sug-1',
    candidateId: 'std-2',
    name: 'Devendra K. Rao',
    rollNo: '2022CSE051',
    department: 'CSE',
    year: '3rd Year',
    cgpa: 8.74,
    compatibilityScore: 96,
    matchTier: 'Exceptional Match',
    matchedFactors: [
      { factor: 'Sleep Schedule', match: 'Both are late night owls (12:30 AM - 1:00 AM)', score: 98 },
      { factor: 'Study Habit', match: 'Both prioritize silent, dedicated in-room study desks', score: 95 },
      { factor: 'Cleanliness Standards', match: 'Both maintain high daily cleanliness standards', score: 96 },
      { factor: 'Noise Tolerance', match: 'Low tolerance for loud decibels during work hours', score: 94 },
      { factor: 'Room Climate', match: 'Agreed temperature band (24°C - 25°C)', score: 98 }
    ],
    status: 'Mutual Match Confirmed', // 'Suggested' | 'Request Sent' | 'Request Received' | 'Mutual Match Confirmed' | 'Declined'
    mutualConsent: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'sug-2',
    candidateId: 'std-12',
    name: 'Kunal Singhal',
    rollNo: '2022IT033',
    department: 'Information Technology',
    year: '3rd Year',
    cgpa: 8.91,
    compatibilityScore: 88,
    matchTier: 'Strong Compatibility',
    matchedFactors: [
      { factor: 'Sleep Schedule', match: 'Bedtime aligns within 45 mins (1:00 AM)', score: 90 },
      { factor: 'Study Habit', match: 'Focused coder; works on hackathons on weekends', score: 85 },
      { factor: 'Cleanliness Standards', match: 'High cleanliness and organized wardrobe', score: 92 },
      { factor: 'Noise Tolerance', match: 'Prefers headphones for music and lectures', score: 86 }
    ],
    status: 'Suggested',
    mutualConsent: false,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'sug-3',
    candidateId: 'std-13',
    name: 'Harshwardhan Patil',
    rollNo: '2022CSE102',
    department: 'CSE',
    year: '3rd Year',
    cgpa: 8.35,
    compatibilityScore: 78,
    matchTier: 'Good Compatibility',
    matchedFactors: [
      { factor: 'Sleep Schedule', match: 'Slight deviation: Sleeps at 11:45 PM', score: 75 },
      { factor: 'Study Habit', match: 'Combines library study with desk study', score: 80 },
      { factor: 'Cleanliness Standards', match: 'Moderate to high cleanliness', score: 82 },
      { factor: 'Noise Tolerance', match: 'Moderate noise tolerance', score: 76 }
    ],
    status: 'Suggested',
    mutualConsent: false,
    avatar: '/karan-malhotra.png'
  },
  {
    id: 'sug-4',
    candidateId: 'std-4',
    name: 'Rohan Mehra',
    rollNo: '2023ECE045',
    department: 'ECE',
    year: '2nd Year',
    cgpa: 7.92,
    compatibilityScore: 54,
    matchTier: 'Low Compatibility',
    matchedFactors: [
      { factor: 'Study Habit', match: 'Divergent: Loves group study with music vs silent study', score: 45 },
      { factor: 'Social Preference', match: 'High party / social visitors vs quiet preference', score: 50 },
      { factor: 'Cleanliness Standards', match: 'Moderate vs High expectation', score: 65 }
    ],
    status: 'Suggested',
    mutualConsent: false,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80'
  }
];

export const INITIAL_LEAVES = [
  {
    id: 'leave-201',
    studentId: 'std-1',
    studentName: 'Aryan Sharma',
    rollNo: '2022CSE042',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811',
    leaveType: 'Overnight Leave', // 'Short Leave (Day Outing)' | 'Overnight Leave' | 'Weekend Leave' | 'Emergency Medical Leave'
    departureDate: '2026-11-25',
    departureTime: '05:30 PM',
    returnDate: '2026-11-27',
    returnTime: '08:00 PM',
    reason: 'Family wedding ceremony in Jaipur. Parent consent email received.',
    destination: 'Jaipur, Rajasthan',
    emergencyContact: '+91 98112 99887 (Father: Rajeev Sharma)',
    status: 'Approved', // 'Pending' | 'Approved' | 'Rejected' | 'Completed' | 'Cancelled'
    appliedAt: '2026-11-18 10:30 AM',
    approvedBy: 'Dr. Rajesh Kumar (Warden)',
    remarks: 'Approved. Student must report to the security gate biometric scanner before 8:00 PM on return.'
  },
  {
    id: 'leave-202',
    studentId: 'std-1',
    studentName: 'Aryan Sharma',
    rollNo: '2022CSE042',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811',
    leaveType: 'Short Leave (Day Outing)',
    departureDate: '2026-11-14',
    departureTime: '02:00 PM',
    returnDate: '2026-11-14',
    returnTime: '08:30 PM',
    reason: 'Book purchases and project hardware component sourcing at City Tech Hub.',
    destination: 'City Center Market',
    emergencyContact: '+91 98112 99887',
    status: 'Completed',
    appliedAt: '2026-11-13 04:15 PM',
    approvedBy: 'Dr. Rajesh Kumar (Warden)',
    remarks: 'Auto-completed via biometric gate check-in at 8:12 PM.'
  },
  {
    id: 'leave-203',
    studentId: 'std-4',
    studentName: 'Rohan Mehra',
    rollNo: '2023ECE045',
    hostelName: 'Mandakini Hall',
    roomNumber: 'A-102',
    leaveType: 'Weekend Leave',
    departureDate: '2026-11-28',
    departureTime: '06:00 PM',
    returnDate: '2026-11-30',
    returnTime: '07:30 PM',
    reason: 'Attending HackIndia Collegiate Finals in New Delhi.',
    destination: 'New Delhi',
    emergencyContact: '+91 99100 22334',
    status: 'Pending',
    appliedAt: '2026-11-19 09:00 AM',
    approvedBy: null,
    remarks: 'Awaiting event confirmation brochure upload.'
  }
];

export const INITIAL_ROOM_TRANSFERS = [
  {
    id: 'TRF-301',
    initiatorStudentId: 'std-12400002',
    initiatorName: 'L Jithesh',
    initiatorRollNo: '12400002',
    initiatorCurrentRoom: 'B-811',
    initiatorCurrentHostel: 'Hostel BS13',
    partnerStudentId: 'std-12400004',
    partnerName: 'Arjun Kapoor',
    partnerRollNo: '12400004',
    partnerCurrentRoom: 'B-102',
    partnerCurrentHostel: 'Hostel BS13',
    reason: 'Academic proximity & collaborative study partner: Both students share common robotics project schedule and mutually agreed to swap rooms.',
    mutualConsentStatus: 'Accepted',
    policyValidation: {
      passed: true,
      checks: [
        { rule: 'Same Hostel Gender Policy', status: 'Passed' },
        { rule: 'Room Rent Fee Parity', status: 'Passed (Zero discrepancy)' },
        { rule: 'Minimum 1 Semester Tenure Completed', status: 'Passed' },
        { rule: 'No Outstanding Disciplinary Actions', status: 'Passed' }
      ]
    },
    wardenApprovalStatus: 'Approved',
    appliedDate: '2026-11-20',
    wardenRemarks: 'Approved by Dr. Rajesh Kumar (Hostel Warden BS13). Inventory checklist verified and room readiness confirmed.'
  },
  {
    id: 'TRF-302',
    initiatorStudentId: 'std-12400005',
    initiatorName: 'Naveen Jindal',
    initiatorRollNo: '12400005',
    initiatorCurrentRoom: 'B-205',
    initiatorCurrentHostel: 'Hostel BS13',
    partnerStudentId: 'std-12400002',
    partnerName: 'L Jithesh',
    partnerRollNo: '12400002',
    partnerCurrentRoom: 'B-811',
    partnerCurrentHostel: 'Hostel BS13',
    reason: 'Quiet study floor & sleep routine alignment: Seeking upper floor room assignment for examination preparation.',
    mutualConsentStatus: 'Pending',
    policyValidation: {
      passed: true,
      checks: [
        { rule: 'Same Hostel Gender Policy', status: 'Passed' },
        { rule: 'Room Rent Fee Parity', status: 'Passed' },
        { rule: 'Minimum 1 Semester Tenure Completed', status: 'Passed' },
        { rule: 'No Outstanding Disciplinary Actions', status: 'Passed' }
      ]
    },
    wardenApprovalStatus: 'Pending',
    appliedDate: '2026-11-26',
    wardenRemarks: 'Awaiting recipient student consent on portal.'
  }
];

export const INITIAL_COMPLAINTS = [
  {
    id: 'cmp-401',
    studentId: 'std-12400002',
    studentName: 'L Jithesh',
    rollNo: '12400002',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811',
    specificLocation: 'Main Study Area (Window Side)',
    category: 'Air Conditioning',
    priority: 'Medium',
    title: 'AC cooling coil whistling sound and mild water condensation',
    description: 'The split AC unit emits a whistling vibration noise when set below 24°C, and slight water dripping was observed on the outer ledge.',
    photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    status: 'In Progress',
    assignedStaff: 'Ramesh Yadav (HVAC Senior Technician)',
    assignedStaffContact: '+91 98765 88990',
    preferredSlot: 'Morning (09:00 AM - 12:00 PM)',
    entryConsentWithGuard: true,
    createdAt: 'Nov 27, 2026, 11:20 AM',
    updatedAt: 'Nov 28, 2026, 03:00 PM',
    updates: [
      { timestamp: 'Nov 27, 2026, 11:20 AM', author: 'L Jithesh (Resident)', note: 'Complaint logged into maintenance queue.' },
      { timestamp: 'Nov 27, 2026, 02:40 PM', author: 'Dr. Rajesh Kumar (Warden)', note: 'Assigned to HVAC technician Ramesh Yadav by Warden Office.' },
      { timestamp: 'Nov 28, 2026, 03:00 PM', author: 'Ramesh Yadav (HVAC)', note: 'Filter cleared; technician scheduled for capacitor and drainage pipe replacement on Nov 30th morning.' }
    ]
  },
  {
    id: 'cmp-402',
    studentId: 'std-12400002',
    studentName: 'L Jithesh',
    rollNo: '12400002',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811',
    specificLocation: 'Corridor & Bed A Wi-Fi Zone',
    category: 'Internet / Wi-Fi',
    priority: 'High',
    title: 'Wi-Fi Access Point 2.4GHz intermittent drops on Block B 8th Floor',
    description: 'SSID "LPU-STUDENT-BS13" connects but fails DNS resolution every 20-30 mins during peak study hours.',
    status: 'Resolved',
    assignedStaff: 'V. Sundaram (Campus Network Admin)',
    assignedStaffContact: '+91 98765 11002',
    preferredSlot: 'Afternoon (01:00 PM - 04:00 PM)',
    entryConsentWithGuard: true,
    rating: 5,
    feedback: 'Cisco access point was rebooted and firmware re-synced. Speed is rock-solid at 250 Mbps now!',
    createdAt: 'Nov 22, 2026, 09:15 AM',
    updatedAt: 'Nov 23, 2026, 01:10 PM',
    updates: [
      { timestamp: 'Nov 22, 2026, 09:15 AM', author: 'L Jithesh (Resident)', note: 'Reported intermittent DNS dropouts during coding session.' },
      { timestamp: 'Nov 22, 2026, 11:00 AM', author: 'Dr. Rajesh Kumar (Warden)', note: 'Forwarded to Central IT & Network Administration.' },
      { timestamp: 'Nov 23, 2026, 01:10 PM', author: 'V. Sundaram (IT Admin)', note: 'Cisco PoE switch port rebooted, channel interference cleared. Resolved.' }
    ]
  },
  {
    id: 'cmp-403',
    studentId: 'std-12400002',
    studentName: 'L Jithesh',
    rollNo: '12400002',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811',
    specificLocation: 'Attached Washroom',
    category: 'Plumbing',
    priority: 'Low',
    title: 'Washroom faucet aerator dripping slowly',
    description: 'Minor drip when handle is in cold position. Needs rubber washer replacement.',
    status: 'Submitted',
    assignedStaff: 'Unassigned',
    assignedStaffContact: null,
    preferredSlot: 'Evening (04:00 PM - 07:00 PM)',
    entryConsentWithGuard: false,
    createdAt: 'Nov 29, 2026, 02:00 PM',
    updatedAt: 'Nov 29, 2026, 02:00 PM',
    updates: [
      { timestamp: 'Nov 29, 2026, 02:00 PM', author: 'L Jithesh (Resident)', note: 'Ticket created by resident through web portal.' }
    ]
  },
  {
    id: 'cmp-404',
    studentId: 'std-12400004',
    studentName: 'Arjun Kapoor',
    rollNo: '12400004',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-102',
    specificLocation: 'Study Desk 2',
    category: 'Electrical',
    priority: 'Emergency',
    title: 'Power socket spark & MCB tripping upon laptop plug-in',
    description: '3-pin 16A socket produced a visible spark and tripped the corridor sub-distribution MCB breaker.',
    photoUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
    status: 'In Progress',
    assignedStaff: 'Suresh Kumar (Chief Electrical Technician)',
    assignedStaffContact: '+91 98765 88991',
    preferredSlot: 'Immediate Emergency',
    entryConsentWithGuard: true,
    createdAt: 'Nov 29, 2026, 04:10 PM',
    updatedAt: 'Nov 29, 2026, 04:25 PM',
    updates: [
      { timestamp: 'Nov 29, 2026, 04:10 PM', author: 'Arjun Kapoor (Resident)', note: 'Emergency ticket raised due to electrical hazard.' },
      { timestamp: 'Nov 29, 2026, 04:20 PM', author: 'Dr. Rajesh Kumar (Warden)', note: 'Emergency dispatched. Technician Suresh Kumar en route.' }
    ]
  },
  {
    id: 'cmp-405',
    studentId: 'std-12400003',
    studentName: 'Priya Mehta',
    rollNo: '12400003',
    hostelName: 'Nilgiri Hall of Residence',
    roomNumber: 'X-204',
    specificLocation: 'Wardrobe 1',
    category: 'Carpentry',
    priority: 'Medium',
    title: 'Steel almirah key cylinder sticking & wardrobe door misaligned',
    description: 'Key gets stuck when turning to double-lock position. Needs latch lubrication or lock replacement.',
    status: 'Assigned',
    assignedStaff: 'Santosh Sharma (Carpentry & Locksmith)',
    assignedStaffContact: '+91 98765 88993',
    preferredSlot: 'Morning (09:00 AM - 12:00 PM)',
    entryConsentWithGuard: true,
    createdAt: 'Nov 28, 2026, 01:45 PM',
    updatedAt: 'Nov 28, 2026, 04:10 PM',
    updates: [
      { timestamp: 'Nov 28, 2026, 01:45 PM', author: 'Priya Mehta (Resident)', note: 'Reported to Nilgiri hostel office.' },
      { timestamp: 'Nov 28, 2026, 04:10 PM', author: 'Dr. Sunita Mukherjee (Warden)', note: 'Assigned to Santosh Sharma.' }
    ]
  },
  {
    id: 'cmp-406',
    studentId: 'std-12400008',
    studentName: 'Aditya Rao',
    rollNo: '12400008',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-405',
    specificLocation: 'Floor 4 Lift Lobby',
    category: 'Cleanliness',
    priority: 'Low',
    title: 'Recycling bin overflow near Floor 4 water dispenser',
    description: 'Waste bin needs daily clearance and floor mopping around cooler.',
    status: 'Resolved',
    assignedStaff: 'Rajesh Mehra (Sanitation Supervisor)',
    assignedStaffContact: '+91 98765 88995',
    preferredSlot: 'Morning',
    entryConsentWithGuard: true,
    rating: 4,
    feedback: 'Cleaned and sanitized by afternoon housekeeping crew.',
    createdAt: 'Nov 26, 2026, 08:30 AM',
    updatedAt: 'Nov 26, 2026, 11:15 AM',
    updates: [
      { timestamp: 'Nov 26, 2026, 08:30 AM', author: 'Aditya Rao (Resident)', note: 'Logged ticket for corridor upkeep.' },
      { timestamp: 'Nov 26, 2026, 11:15 AM', author: 'Rajesh Mehra (Supervisor)', note: 'Housekeeping completed.' }
    ]
  }
];

export const INITIAL_PAYMENTS = [
  {
    id: 'pay-501',
    studentId: 'std-12400002',
    rollNo: '12400002',
    studentName: 'L Jithesh',
    invoiceNumber: 'INV-2026-AUT-0891',
    academicTerm: 'Autumn Semester 2026-27',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811 (Double AC)',
    totalAmount: 48000,
    paidAmount: 48000,
    pendingAmount: 0,
    dueDate: '2026-08-15',
    paymentDate: '2026-08-12',
    status: 'Paid', // 'Paid' | 'Partially Paid' | 'Pending' | 'Overdue'
    paymentMethod: 'UPI / NetBanking (SBI Collect)',
    transactionId: 'TXN893471092837',
    breakdown: [
      { item: 'Room Rent (Double AC)', amount: 28000 },
      { item: 'Electricity & Central Utilities', amount: 8000 },
      { item: 'Hostel Maintenance & Cleanliness Fund', amount: 4000 },
      { item: 'Common Amenities & High-Speed Internet', amount: 3000 },
      { item: 'Mess Caution Deposit (Refundable)', amount: 5000 }
    ]
  },
  {
    id: 'pay-502',
    studentId: 'std-12400002',
    rollNo: '12400002',
    studentName: 'L Jithesh',
    invoiceNumber: 'INV-2027-SPR-0112',
    academicTerm: 'Spring Semester 2026-27 (Upcoming)',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811 (Double AC)',
    totalAmount: 48000,
    paidAmount: 0,
    pendingAmount: 48000,
    dueDate: '2027-01-10',
    paymentDate: null,
    status: 'Pending',
    paymentMethod: null,
    transactionId: null,
    breakdown: [
      { item: 'Room Rent (Double AC)', amount: 28000 },
      { item: 'Electricity & Central Utilities', amount: 8000 },
      { item: 'Hostel Maintenance & Cleanliness Fund', amount: 4000 },
      { item: 'Common Amenities & High-Speed Internet', amount: 3000 },
      { item: 'Mess Advance for Spring Term', amount: 5000 }
    ]
  },
  {
    id: 'pay-503',
    studentId: 'std-12400002',
    rollNo: '12400002',
    studentName: 'L Jithesh',
    invoiceNumber: 'INV-2026-SUM-0044',
    academicTerm: 'Summer Term 2026 (Optional Stay)',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811 (Double AC)',
    totalAmount: 14000,
    paidAmount: 14000,
    pendingAmount: 0,
    dueDate: '2026-06-10',
    paymentDate: '2026-06-08',
    status: 'Paid',
    paymentMethod: 'Debit Card Gateway',
    transactionId: 'TXN771029481902',
    breakdown: [
      { item: 'Summer Pro-rated Hostel Rent', amount: 10000 },
      { item: 'Summer Utilities & AC Surcharge', amount: 4000 }
    ]
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ann-601',
    title: 'Routine Water Tank Cleaning & Solar Heater Maintenance Notice',
    category: 'Maintenance', // 'Urgent' | 'Notice' | 'Maintenance' | 'Event'
    targetHostel: 'Hostel BS13',
    date: '2026-11-28',
    author: 'Dr. Rajesh Kumar (Chief Warden)',
    pinned: true,
    content: 'Please be informed that the overhead solar water tanks and supply manifolds for Blocks A & B will undergo scheduled chemical sanitization on Saturday, 30th Nov from 09:00 AM to 01:00 PM. Water supply will be maintained via auxiliary ground pumps with normal pressure restored by afternoon.'
  },
  {
    id: 'ann-602',
    title: 'Inter-Hostel Cultural & Sports Fest "Tarang 2026" Registrations Open',
    category: 'Event',
    targetHostel: 'All Hostels',
    date: '2026-11-25',
    author: 'Student Welfare & Sports Council',
    pinned: false,
    content: 'Inter-hostel sports tournaments for Cricket, Football, Table Tennis, Badminton, and Chess kick off next week. Interested residents can submit team rosters to their block captains before 3rd December at the sports arena desk.'
  },
  {
    id: 'ann-603',
    title: 'Mandatory Policy-Driven Spring 2027 Room Allocation Schedule',
    category: 'Urgent',
    targetHostel: 'All Hostels',
    date: '2026-11-20',
    author: 'Office of Dean of Student Affairs',
    pinned: true,
    content: 'The Policy-Driven Room Allocation Engine will run draft batch allocations for the next academic cycle starting 10th December. Ensure your 35-question compatibility test answers and mutual roommate requests are verified and locked before 5th December 11:59 PM.'
  },
  {
    id: 'ann-604',
    title: 'Night Study Lounge High-Speed Wi-Fi AP Upgrade in Block B',
    category: 'Notice',
    targetHostel: 'Hostel BS13',
    date: '2026-11-18',
    author: 'Central IT Network Admin',
    pinned: false,
    content: 'Cisco Wi-Fi 6 access points have been upgraded on Floor 8 and the Ground Floor Common Study Hall. Peak throughput is now 350 Mbps. Please report any intermittent drops to the maintenance portal.'
  }
];

export const INITIAL_VISITORS = [
  {
    id: 'vis-701',
    visitorName: 'Rajeev Sharma',
    contactNumber: '+91 98112 99887',
    relation: 'Father',
    studentId: 'std-1',
    studentName: 'Aryan Sharma',
    rollNo: '2022CSE042',
    hostelName: 'Hostel BS13',
    roomNumber: 'B-811',
    purpose: 'Visiting from Jaipur to deliver winter clothes and documents.',
    idProofType: 'Aadhaar Card (XXXX-XXXX-4819)',
    checkInTime: '2026-11-19 11:30 AM',
    checkOutTime: '2026-11-19 04:45 PM',
    status: 'Checked Out', // 'Checked In' | 'Checked Out'
    guardName: 'Surender Singh (Security Gate 2)'
  },
  {
    id: 'vis-702',
    visitorName: 'Aditya Mathur',
    contactNumber: '+91 97110 55443',
    relation: 'Cousin Brother',
    studentId: 'std-4',
    studentName: 'Rohan Mehra',
    rollNo: '2023ECE045',
    hostelName: 'Mandakini Hall',
    roomNumber: 'A-102',
    purpose: 'Campus tour and study material exchange.',
    idProofType: 'Driving License',
    checkInTime: '2026-11-19 03:15 PM',
    checkOutTime: null,
    status: 'Checked In',
    guardName: ' Surender Singh'
  }
];

export const INITIAL_POLICIES = {
  version: 'v3.4.2-2026',
  lastUpdated: '2026-11-15',
  effectiveDate: '2026-12-01',
  author: 'Prof. K. Venkatesh (Hostel Policy Administrator)',
  applicationDeadlines: {
    submissionDeadline: '2026-11-30T23:59:59',
    roommateLockDeadline: '2026-11-30T23:59:59',
    wardenApprovalDeadline: '2026-12-05T18:00:00',
    finalPublishDate: '2026-12-07T10:00:00'
  },
  weights: {
    cgpaWeight: 35, // 35%
    distanceWeight: 40, // 40%
    seniorityWeight: 15, // 15%
    roommateMatchWeight: 10 // 10%
  },
  accessibilityRules: {
    pwdPriority: true,
    pwdFloorConstraint: 'Ground Floor Mandatory',
    medicalQuotaPercentage: 5
  },
  tieBreakerRules: [
    '1. Higher Cumulative CGPA',
    '2. Longer Distance from Residence (Google Maps distance standard)',
    '3. Earliest Application Submission Timestamp',
    '4. Random Hash Seed Deterministic Tie-Breaker'
  ],
  quotas: {
    generalCategory: 60,
    meritScholarCategory: 15,
    sportsQuota: 10,
    internationalExchange: 10,
    pwdAccessible: 5
  },
  roomRules: {
    singleRoomEligibilityMinCgpa: 8.5,
    singleRoomSeniorityMinYear: 3,
    maxOccupancyDouble: 2,
    maxOccupancyTriple: 3
  }
};

export const INITIAL_AUDIT_LOGS = [
  {
    id: 'aud-801',
    timestamp: '2026-11-19 14:10:22',
    user: 'Prof. K. Venkatesh',
    role: 'Administrator',
    action: 'Policy Parameter Calibration',
    target: 'CGPA Priority Weight adjusted from 30% to 35%',
    previousStatus: 'Weight: 30',
    updatedStatus: 'Weight: 35',
    reason: 'Academic council mandate prioritizing collegiate GPA for single rooms.'
  },
  {
    id: 'aud-802',
    timestamp: '2026-11-18 16:45:10',
    user: 'Dr. Rajesh Kumar',
    role: 'Warden',
    action: 'Application Approved',
    target: 'Application #app-101 (Aryan Sharma - 2022CSE042)',
    previousStatus: 'Under Review',
    updatedStatus: 'Approved (Room A-204)',
    reason: 'Documents verified and roommate compatibility consent signed.'
  },
  {
    id: 'aud-803',
    timestamp: '2026-11-18 10:30:00',
    user: 'Dr. Rajesh Kumar',
    role: 'Warden',
    action: 'Leave Request Authorized',
    target: 'Leave #leave-201 (Aryan Sharma)',
    previousStatus: 'Pending',
    updatedStatus: 'Approved',
    reason: 'Parent consent validated via verified phone call.'
  },
  {
    id: 'aud-804',
    timestamp: '2026-11-17 11:20:00',
    user: 'Aryan Sharma',
    role: 'Student',
    action: 'Maintenance Complaint Raised',
    target: 'Complaint #cmp-401 (AC Vibration)',
    previousStatus: 'None',
    updatedStatus: 'Submitted',
    reason: 'Student report via mobile portal.'
  }
];

export const MOCK_USERS = {
  student: {
    id: 'std-1',
    name: 'Aryan Sharma',
    role: 'student',
    rollNo: '2022CSE042',
    email: 'aryan.sharma@lpu.in',
    hostel: 'Hostel BS13',
    hostelName: 'Hostel BS13',
    room: 'B-811',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
  },
  warden: {
    id: 'wrd-1',
    name: 'Dr. Rajesh Kumar',
    role: 'warden',
    designation: 'Chief Warden & Associate Professor',
    department: 'School of Computer Science & Engineering',
    email: 'warden.bs13@lpu.in',
    alternateEmail: 'rajesh.kumar@lpu.in',
    phone: '+91 98765 43210',
    emergencyPhone: '+91 98765 43299',
    intercom: 'Ext. 2101',
    officeLocation: 'Block B, Ground Floor, Room G-02, Hostel BS13',
    officeHours: '4:00 PM – 7:00 PM (Monday – Friday)',
    weekendHours: '10:00 AM – 1:00 PM (Saturday)',
    assignedHostelId: 'hostel-1',
    assignedHostelName: 'Hostel BS13',
    hostelType: 'Boys Residence',
    assignedBlocks: ['Block A (Floors 1-8)', 'Block B (Floors 1-8)'],
    totalResidentsSupervised: 218,
    status: 'Available in Office',
    qualifications: 'Ph.D. in Network Security (IIT Delhi), M.Tech (CSE)',
    experience: '14+ years in university administration & academic instruction',
    bio: 'Dedicated to cultivating a supportive, disciplined, and technologically enriched living environment for Hostel BS13 residents. Actively oversees room allocations, student welfare committees, and emergency student care.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80'
  },
  admin: {
    id: 'adm-1',
    name: 'Prof. K. Venkatesh',
    role: 'admin',
    designation: 'Dean of Student Welfare & Chief Residential Operations Officer',
    department: 'Directorate of Student Affairs & Welfare • Lovely Professional University',
    email: 'admin.hostels@lpu.in',
    alternateEmail: 'k.venkatesh@lpu.in',
    phone: '+91 1824 517200',
    mobile: '+91 98765 43200',
    intercom: 'Ext. 1001',
    officeLocation: 'Administrative Block A, 3rd Floor, Executive Suite 302, Main Campus',
    officeHours: '09:30 AM – 05:30 PM (Monday – Friday)',
    status: 'In Executive Office',
    qualifications: 'Ph.D. in Educational Administration (IIM Ahmedabad), M.S. (BITS Pilani)',
    experience: '22+ years in university governance, institutional student welfare, and hostel management',
    bio: 'Leading university-wide residential initiatives, policy formulation for 18,000+ campus residents, algorithm-assisted compatibility housing, and rapid grievance escalation frameworks.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  }
};

export const INITIAL_WARDENS = [
  {
    id: 'wrd-1',
    name: 'Dr. Rajesh Kumar',
    designation: 'Chief Warden & Associate Professor',
    department: 'School of Computer Science & Engineering',
    role: 'warden',
    gender: 'Male',
    assignedHostelId: 'hostel-1',
    assignedHostelName: 'Hostel BS13',
    hostelType: 'Boys Residence',
    assignedBlocks: ['Block A (Floors 1-8)', 'Block B (Floors 1-8)'],
    totalResidentsSupervised: 218,
    email: 'warden.bs13@lpu.in',
    alternateEmail: 'rajesh.kumar@lpu.in',
    phone: '+91 98765 43210',
    emergencyPhone: '+91 98765 43299',
    intercom: 'Ext. 2101',
    officeLocation: 'Block B, Ground Floor, Room G-02, Hostel BS13',
    officeHours: '4:00 PM – 7:00 PM (Monday – Friday)',
    weekendHours: '10:00 AM – 1:00 PM (Saturday)',
    status: 'Available in Office',
    qualifications: 'Ph.D. in Network Security (IIT Delhi), M.Tech (CSE)',
    experience: '14+ years academic instruction & 6 years residential student welfare',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    bio: 'Dedicated to cultivating a supportive, disciplined, and technologically enriched living environment for Hostel BS13 residents. Actively oversees room allocations, student welfare committees, and emergency student care.',
    jurisdiction: [
      'Final approval of Hostel Applications & Allocations',
      'Leave Sanctioning & Outstation Night Gate Passes',
      'Mutual Room Shifting & Transfer Grievances',
      'Hostel Disciplinary Committee & Code of Conduct',
      'Infrastructure Maintenance & Facilities Oversight'
    ],
    assistantWardens: [
      { name: 'Dr. Harpreet Singh', role: 'Assistant Warden (Night Curfew & Sports)', phone: '+91 98765 43215' },
      { name: 'Mr. Gurpreet Sandhu', role: 'Senior Resident Caretaker', phone: '+91 98765 43216' }
    ]
  },
  {
    id: 'wrd-2',
    name: 'Dr. Sunita Mukherjee',
    designation: 'Warden & Professor',
    department: 'Department of Biotechnology & Life Sciences',
    role: 'warden',
    gender: 'Female',
    assignedHostelId: 'hostel-2',
    assignedHostelName: 'Nilgiri Hall of Residence',
    hostelType: 'Girls Residence',
    assignedBlocks: ['Block X', 'Block Y', 'Block Z'],
    totalResidentsSupervised: 185,
    email: 'warden.nilgiri@university.edu',
    alternateEmail: 'sunita.mukherjee@university.edu',
    phone: '+91 98765 43211',
    emergencyPhone: '+91 98765 43298',
    intercom: 'Ext. 2201',
    officeLocation: 'Administrative Block, Nilgiri Wing 1, Room G-05',
    officeHours: '3:30 PM – 6:30 PM (Monday – Saturday)',
    weekendHours: '11:00 AM – 2:00 PM (Saturday)',
    status: 'On Campus Rounds',
    qualifications: 'Ph.D. in Cellular Biology (AIIMS New Delhi), Post-Doc (Cambridge)',
    experience: '12+ years in university administration, Women Safety Board Chair',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Championing holistic student well-being, residential mental health programs, and safe community spaces. Leads regular town-hall discussions with resident representatives.',
    jurisdiction: [
      'Nilgiri Hall Resident Governance & Security Checks',
      'Women Safety Council & Anti-Harassment Cell',
      'Dining Hall Nutritional Oversight & Hygiene Standards',
      'Cultural & Sports Activities Coordination'
    ],
    assistantWardens: [
      { name: 'Ms. Kavita Sharma', role: 'Assistant Warden (Student Welfare)', phone: '+91 98765 43217' }
    ]
  },
  {
    id: 'wrd-3',
    name: 'Prof. Amitava Ghosh',
    designation: 'Warden & International Student Liaison',
    department: 'School of Electronics & Electrical Engineering',
    role: 'warden',
    gender: 'Male',
    assignedHostelId: 'hostel-3',
    assignedHostelName: 'Himalaya International Residence',
    hostelType: 'Co-ed / International Residence',
    assignedBlocks: ['North Wing (Floors 1-4)', 'South Wing (Floors 1-4)'],
    totalResidentsSupervised: 96,
    email: 'warden.himalaya@university.edu',
    alternateEmail: 'amitava.ghosh@university.edu',
    phone: '+91 98765 43212',
    emergencyPhone: '+91 98765 43297',
    intercom: 'Ext. 2301',
    officeLocation: 'Central Reception, HIR Ground Floor, Executive Cabin 3',
    officeHours: '10:00 AM – 1:00 PM, 4:00 PM – 6:00 PM (Mon – Fri)',
    weekendHours: '10:00 AM – 12:00 PM (Saturday by appointment)',
    status: 'In Meeting',
    qualifications: 'Ph.D. in VLSI Design (NUS Singapore), Senior IEEE Member',
    experience: '16+ years of international academia & multicultural residence facilitation',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Assists international exchange students and domestic scholars in multicultural harmony, visa compliance clearances, and premium residential comfort.',
    jurisdiction: [
      'International Scholar Housing Compliance',
      'Cross-Cultural Resident Integration & Community Events',
      'Central Climate & Energy Efficiency Management',
      'Executive Suite Guest Allotments'
    ],
    assistantWardens: [
      { name: 'Mr. David Miller', role: 'International Student Advisor', phone: '+91 98765 43218' }
    ]
  },
  {
    id: 'wrd-4',
    name: 'Dr. Harpreet Singh',
    designation: 'Assistant Warden & Night Resident Officer',
    department: 'Department of Physical Education',
    role: 'warden',
    gender: 'Male',
    assignedHostelId: 'hostel-1',
    assignedHostelName: 'Hostel BS13',
    hostelType: 'Boys Residence',
    assignedBlocks: ['Block A & B (Night Shift Operations)'],
    totalResidentsSupervised: 218,
    email: 'asst.warden.bs13@lpu.in',
    alternateEmail: 'harpreet.singh@lpu.in',
    phone: '+91 98765 43215',
    emergencyPhone: '+91 98765 43296',
    intercom: 'Ext. 2105',
    officeLocation: 'Block A, Ground Floor, Room G-01, Hostel BS13',
    officeHours: '7:00 PM – 10:30 PM (Daily Night Shift)',
    weekendHours: '6:00 PM – 11:00 PM (Saturday & Sunday)',
    status: 'Available in Office',
    qualifications: 'Ph.D. in Sports Physiology, Certified First Responder',
    experience: '8+ years hostel residency supervision & athletic training',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'First point of contact for night gate-passes, medical ambulance dispatch, gym & indoor sports hall bookings, and quiet hour enforcement.',
    jurisdiction: [
      'Night Gate Pass Verifications & Biometric Entry Checks',
      'Immediate Medical Dispatch to University Health Center',
      'Sports Arena & Gym Equipment Access',
      'Corridor Safety & Quiet Hours Oversight'
    ],
    assistantWardens: []
  }
];

export const MAINTENANCE_TECHNICIANS = [
  { id: 'tech-1', name: 'Ramesh Yadav', role: 'HVAC & AC Senior Technician', phone: '+91 98765 88990', badge: 'Certified Daikin/Voltas Specialist', rating: 4.8 },
  { id: 'tech-2', name: 'Suresh Kumar', role: 'Chief Electrical Technician', phone: '+91 98765 88991', badge: 'High-Voltage Licensed Electrician', rating: 4.9 },
  { id: 'tech-3', name: 'Manoj Verma', role: 'Plumbing & Drainage Expert', phone: '+91 98765 88992', badge: 'Master Plumber', rating: 4.7 },
  { id: 'tech-4', name: 'Santosh Sharma', role: 'Carpentry & Door Locksmith', phone: '+91 98765 88993', badge: 'Godrej Lock Specialist', rating: 4.6 },
  { id: 'tech-5', name: 'V. Sundaram', role: 'Campus Wi-Fi & Network Admin', phone: '+91 98765 11002', badge: 'Cisco Certified Network Assoc.', rating: 4.9 },
  { id: 'tech-6', name: 'Rajesh Mehra', role: 'Sanitation & Housekeeping Lead', phone: '+91 98765 88995', badge: 'Hygiene & Pest Control Supervisor', rating: 4.7 }
];

export const EMERGENCY_HELPLINES = [
  { title: '24/7 Security Control Room', phone: '+91 1824 517000', alt: 'Ext. 100', category: 'Security' },
  { title: 'University Hospital & Ambulance', phone: '+91 1824 517108', alt: 'Toll-free 108', category: 'Medical' },
  { title: 'Fire & Emergency Services', phone: '+91 1824 517101', alt: 'Ext. 101', category: 'Emergency' },
  { title: 'National Anti-Ragging Helpline', phone: '1800-180-5522', alt: '24x7 Toll Free', category: 'Student Welfare' },
  { title: 'Hostel BS13 Night Caretaker Desk', phone: '+91 98765 43216', alt: 'Gate B Desk', category: 'Hostel' },
  { title: 'Student Counseling & Mental Well-being', phone: '+91 1824 517333', alt: 'Confidential Support', category: 'Counseling' }
];

export const INITIAL_APPOINTMENTS = [
  {
    id: 'apt-1',
    studentId: 'std-12400002',
    studentName: 'L Jithesh',
    rollNo: '12400002',
    wardenId: 'wrd-1',
    wardenName: 'Dr. Rajesh Kumar',
    hostelName: 'Hostel BS13',
    date: '2026-12-02',
    timeSlot: '04:30 PM - 05:00 PM',
    purpose: 'Special lab equipment accommodation & extra desk permission',
    status: 'Confirmed',
    meetingLocation: 'Warden Office, Block B, Room G-02',
    studentNotes: 'Need official endorsement for bringing a dual-monitor setup for semester capstone project.',
    wardenRemarks: 'Slot confirmed. Please bring college ID card and equipment specs.'
  }
];
