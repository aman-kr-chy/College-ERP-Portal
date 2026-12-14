const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Fail loudly at boot rather than silently signing tokens with a value that is
// committed to the repository and therefore public.
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  console.error('FATAL: JWT_SECRET is not set. Refusing to start with a guessable signing key.');
  process.exit(1);
}

/**
 * Reads the bearer token from the Authorization header.
 *
 * `allowQueryToken` additionally accepts ?token=... , which is required for
 * endpoints opened with window.open() — a browser navigation cannot carry an
 * Authorization header. Query tokens leak into browser history, referrers and
 * server logs, so this is enabled only on the PDF download routes.
 */
const extractToken = (req, allowQueryToken) => {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) return header.split(' ')[1];
  if (allowQueryToken && typeof req.query.token === 'string') return req.query.token;
  return null;
};

const authenticate = (allowQueryToken) => async (req, res, next) => {
  const token = extractToken(req, allowQueryToken);
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }
    if (req.user.status && req.user.status !== 'active') {
      return res.status(401).json({ message: 'Account is inactive' });
    }
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

const protect = authenticate(false);

// Same guarantees as protect, but usable from window.open / <a href> flows.
const protectDownload = authenticate(true);

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an admin' });
  }
};

const isStaff = (req, res, next) => {
  if (req.user && (req.user.role === 'staff' || req.user.role === 'admin')) {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as staff' });
  }
};

const isStudent = (req, res, next) => {
  if (req.user && req.user.role === 'student') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as student' });
  }
};

/**
 * Allows staff/admin through, or a student acting on their own record.
 * `lookup` resolves the owning User id for the requested resource.
 */
const isSelfOrStaff = (lookup) => async (req, res, next) => {
  try {
    if (req.user && (req.user.role === 'admin' || req.user.role === 'staff')) return next();

    const ownerId = await lookup(req);
    if (ownerId && req.user && ownerId.toString() === req.user._id.toString()) return next();

    return res.status(403).json({ message: 'Not authorized to access this record' });
  } catch (error) {
    return res.status(403).json({ message: 'Not authorized to access this record' });
  }
};

module.exports = { protect, protectDownload, isAdmin, isStaff, isStudent, isSelfOrStaff, JWT_SECRET };
