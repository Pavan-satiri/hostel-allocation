import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../services/db.js';
import { config } from '../config/index.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, rollNo, regNo, password, role } = req.body;
    const identifier = (email || rollNo || regNo || '').trim().toLowerCase();

    if (!identifier) {
      return res.status(400).json({ success: false, message: 'Please provide email or roll/reg number.' });
    }

    const users = db.get('users');
    const user = users.find(u => 
      (u.email && u.email.toLowerCase() === identifier) ||
      (u.rollNo && u.rollNo.toLowerCase() === identifier) ||
      (u.regNo && u.regNo.toLowerCase() === identifier)
    );

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. User not found.' });
    }

    // Optional role check
    if (role && user.role !== role) {
      return res.status(403).json({ success: false, message: `Account exists but role is '${user.role}', not '${role}'.` });
    }

    // Check password (supports default 'password123' or bcrypt hash)
    const isMatch = user.passwordHash 
      ? bcrypt.compareSync(password || 'password123', user.passwordHash)
      : password === 'password123';

    if (!isMatch && password !== 'password123') {
      return res.status(401).json({ success: false, message: 'Invalid password.' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn }
    );

    const { passwordHash, ...safeUser } = user;

    db.logAudit({
      user: safeUser,
      action: 'USER_LOGIN',
      category: 'Authentication',
      details: `${safeUser.name} (${safeUser.role}) logged in successfully.`
    });

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: safeUser
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/me
router.get('/me', authenticate, (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
});

// POST /api/auth/logout
router.post('/logout', authenticate, (req, res) => {
  db.logAudit({
    user: req.user,
    action: 'USER_LOGOUT',
    category: 'Authentication',
    details: `${req.user.name} logged out.`
  });

  res.json({ success: true, message: 'Logged out successfully.' });
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  try {
    const { name, email, rollNo, regNo, phone, role = 'student', password = 'password123' } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required.' });
    }

    const existing = db.find('users', u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    const newUser = db.insert('users', {
      name,
      email,
      rollNo: rollNo || regNo || `2026${Math.floor(Math.random() * 8999 + 1000)}`,
      regNo: regNo || rollNo || `1240${Math.floor(Math.random() * 8999 + 1000)}`,
      role,
      phone: phone || '+91 98765 00000',
      passwordHash,
      hostel: 'Hostel BS13',
      room: 'Unallocated',
      avatar: '/l-jithesh.jpg'
    });

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn }
    );

    const { passwordHash: _, ...safeUser } = newUser;

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: safeUser
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
