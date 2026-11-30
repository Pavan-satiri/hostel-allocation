const { io } = require('socket.io-client');

const SOCKET_URL = 'http://localhost:5000';

async function runMultiTabSyncTest() {
  console.log('🧪 Starting Multi-Tab Real-time Socket.io Sync Test...\n');

  // Tab 1: Student
  const tab1 = io(SOCKET_URL, { transports: ['websocket'] });
  // Tab 2: Warden
  const tab2 = io(SOCKET_URL, { transports: ['websocket'] });

  await new Promise((resolve) => {
    let connected = 0;
    tab1.on('connect', () => {
      console.log('✅ Tab 1 (Student) connected: ID =', tab1.id);
      connected++;
      if (connected === 2) resolve();
    });
    tab2.on('connect', () => {
      console.log('✅ Tab 2 (Warden) connected: ID =', tab2.id);
      connected++;
      if (connected === 2) resolve();
    });
  });

  console.log('\n--- Test 1: Student in Tab 1 submits application -> Warden in Tab 2 receives in real time ---');
  const testApp = {
    id: 'app-test-999',
    studentName: 'L Jithesh',
    regNo: '12400002',
    status: 'Submitted',
    preferredHostel: 'Hostel BS13'
  };

  const p1 = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Timeout waiting for application_updated in Tab 2')), 5000);
    tab2.on('application_updated', (data) => {
      clearTimeout(timer);
      console.log('🎯 [Tab 2 Received] application_updated:', data.id, 'for', data.studentName);
      resolve();
    });
  });

  tab1.emit('application_submitted', testApp);
  await p1;

  console.log('\n--- Test 2: Warden in Tab 2 approves leave -> Student in Tab 1 receives in real time ---');
  const testLeave = {
    id: 'leave-test-888',
    studentName: 'L Jithesh',
    status: 'Approved',
    remarks: 'Approved for family visit'
  };

  const p2 = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Timeout waiting for leave_updated in Tab 1')), 5000);
    tab1.on('leave_updated', (data) => {
      clearTimeout(timer);
      console.log('🎯 [Tab 1 Received] leave_updated:', data.id, 'Status =', data.status);
      resolve();
    });
  });

  tab2.emit('leave_status_updated', testLeave);
  await p2;

  console.log('\n--- Test 3: Warden in Tab 2 broadcasts notice -> Student in Tab 1 receives in real time ---');
  const testNotice = {
    id: 'ann-test-777',
    title: 'Water Supply Maintenance Notice',
    content: 'Maintenance between 2 PM - 5 PM',
    priority: 'High'
  };

  const p3 = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Timeout waiting for announcement_updated in Tab 1')), 5000);
    tab1.on('announcement_updated', (data) => {
      clearTimeout(timer);
      console.log('🎯 [Tab 1 Received] announcement_updated:', data.id, 'Title =', data.title);
      resolve();
    });
  });

  tab2.emit('announcement_posted', testNotice);
  await p3;

  tab1.disconnect();
  tab2.disconnect();

  console.log('\n🎉 ALL REAL-TIME MULTI-TAB TESTS PASSED SUCCESSFULLY! Both tabs sync instantaneously without page reload.');
}

runMultiTabSyncTest().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
