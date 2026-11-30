const http = require('http');
const path = require('path');
const { URL } = require('url');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev, dir: __dirname });
const handle = app.getRequestHandler();
const PORT = process.env.PORT || 5000;

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        console.error('[readJsonBody] Raw body parse error:', raw, err);
        reject(new Error(`Invalid JSON request body: ${raw.slice(0, 50)}`));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(body);
}

async function start() {
  await app.prepare();

  // Load MongoDB database connection & API handler
  const { connectDatabase } = await import('../database/connection.js');
  const { seedDatabase } = await import('../database/seed.js');
  const { handleApiRequest } = await import('./server/routes/api.js');

  const dbConnection = await connectDatabase();
  if (dbConnection) {
    try {
      const seedResult = await seedDatabase({ force: false });
      if (seedResult && seedResult.seeded) {
        console.log(`[MongoDB] Auto-seeded ${seedResult.collectionsSeeded} collections.`);
      }
    } catch (seedErr) {
      console.warn('[MongoDB] Seeding notice:', seedErr.message);
    }
  }

  const server = http.createServer(async (req, res) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      });
      return res.end();
    }

    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = parsedUrl.pathname;

    // Route /api/* requests to MongoDB API handler
    if (pathname.startsWith('/api/')) {
      try {
        const body = ['POST', 'PUT', 'PATCH'].includes(req.method.toUpperCase())
          ? await readJsonBody(req)
          : {};

        const result = await handleApiRequest(req, res, pathname, body);
        if (result && !result.unhandled) {
          // Broadcast real-time Socket.io events on mutations
          if (global.io && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method.toUpperCase())) {
            if (pathname.includes('/applications')) {
              global.io.emit('application_updated', result.data);
            } else if (pathname.includes('/leaves')) {
              global.io.emit('leave_updated', result.data);
            } else if (pathname.includes('/complaints')) {
              global.io.emit('complaint_updated', result.data);
            } else if (pathname.includes('/announcements')) {
              global.io.emit('announcement_updated', result.data);
            }
          }
          return sendJson(res, result.status, result.data);
        }
      } catch (apiErr) {
        console.error('[API Handler Error]:', apiErr);
        return sendJson(res, 500, { error: apiErr.message || 'Internal Server Error' });
      }
    }

    // Default to Next.js handler
    return handle(req, res, parsedUrl);
  });

  // Attach Socket.io
  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']
    }
  });

  global.io = io;

  io.on('connection', (socket) => {
    console.log(`⚡ [Socket.io] Tab/Client connected: ${socket.id}`);

    socket.on('application_submitted', (data) => {
      io.emit('application_updated', data);
      io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Hostel Application',
        message: `${data?.studentName || 'Student'} submitted an application.`,
        type: 'info',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('application_reviewed', (data) => {
      io.emit('application_updated', data);
      io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'Application Status Updated',
        message: `Application for ${data?.studentName || data?.regNo} was ${data?.status}.`,
        type: data?.status === 'Approved' ? 'success' : 'warning',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('leave_applied', (data) => {
      io.emit('leave_updated', data);
      io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Outpass / Leave Request',
        message: `${data?.studentName || 'Student'} applied for leave to ${data?.destination || 'Home'}.`,
        type: 'info',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('leave_status_updated', (data) => {
      io.emit('leave_updated', data);
      io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'Leave Application Status',
        message: `Leave for ${data?.studentName || 'student'} was ${data?.status}.`,
        type: data?.status === 'Approved' ? 'success' : 'error',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('complaint_lodged', (data) => {
      io.emit('complaint_updated', data);
      io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Complaint Lodged',
        message: `${data?.title || 'Maintenance issue'} in Room ${data?.room || ''}.`,
        type: 'warning',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('complaint_status_updated', (data) => {
      io.emit('complaint_updated', data);
      io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'Complaint Updated',
        message: `Complaint #${data?.ticketId || ''} status changed to ${data?.status}.`,
        type: 'info',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('announcement_posted', (data) => {
      io.emit('announcement_updated', data);
      io.emit('realtime_notification', {
        id: `notif-${Date.now()}`,
        title: 'New Circular / Notice',
        message: data?.title || 'An announcement was published.',
        type: 'info',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('disconnect', () => {
      console.log(`🔌 [Socket.io] Tab/Client disconnected: ${socket.id}`);
    });
  });

  server.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 Next.js + MongoDB API + Socket.io Server running!`);
    console.log(`📡 URL: http://localhost:${PORT}`);
    console.log(`🍃 MongoDB Layer: backend/database/ (Mongoose Models)`);
    console.log(`⚡ WebSocket / Socket.io: ws://localhost:${PORT}`);
    console.log(`====================================================`);
  });
}

start().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
