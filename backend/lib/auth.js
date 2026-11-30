import jwt from 'jsonwebtoken';
import { db } from './db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_hostel_allocation_jwt_key_2026';

export function verifyAuth(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    const user = db.find('users', u => u.id === decoded.id || u.email === decoded.email);
    if (!user) return null;

    const { passwordHash, ...safeUser } = user;
    return safeUser;
  } catch (err) {
    return null;
  }
}

export function withAuth(handler, allowedRoles = []) {
  return async (req, res) => {
    // Handle CORS preflight options
    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    const user = verifyAuth(req);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Authentication required. Invalid or missing token.' });
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: role '${user.role}' is not authorized to access this resource.`
      });
    }

    req.user = user;
    return handler(req, res);
  };
}
