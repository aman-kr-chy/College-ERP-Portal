const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Staff = require('../models/Staff');
const rateLimit = require('express-rate-limit');
const { protect, JWT_SECRET } = require('../middleware/authMiddleware');

// Brute-force guard. Login is the only unauthenticated endpoint that reveals
// whether a credential is valid, so it is metered per IP.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
});

// @route   POST /api/auth/login
// @desc    Auth user & get token
router.post('/login', loginLimiter, async (req, res) => {
  const { email, password, role } = req.body;
  try {
    // Reject non-string credentials outright: a JSON body can smuggle an object
    // such as {"$ne": null} into the query layer, and .replace() on a non-string
    // would throw before any validation happened.
    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const escapeRegex = (string) => string.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
    const safeEmail = escapeRegex(email);
    const emailRegex = new RegExp(`^${safeEmail}$`, 'i');
    let query = { email: emailRegex };
    if (role) {
      query.role = role;
    }
    
    let user = await User.findOne(query);
    console.log('Login attempt:', { email, role, userFoundByEmail: !!user });
    
    // If not found by email, check if they entered a Student ID instead
    if (!user && (!role || role === 'student')) {
      const student = await Student.findOne({ studentId: new RegExp(`^${safeEmail}$`, 'i') });
      if (student) {
        user = await User.findById(student.user);
      }
    }

    // If still not found, check if they entered a Staff ID instead
    if (!user && (!role || role === 'staff')) {
      const staff = await Staff.findOne({ staffId: new RegExp(`^${safeEmail}$`, 'i') });
      console.log('Checked staff:', { staffFound: !!staff, staffId: staff?.staffId });
      if (staff) {
        user = await User.findById(staff.user);
        console.log('User found from staff:', !!user);
      }
    }

    console.log('Final user before password check:', !!user);
    if (user) {
      if (!user.password) {
        return res.status(401).json({ message: 'Account is not fully set up (missing password)' });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      console.log('Password match:', isMatch);
      if (isMatch) {
        if (user.status !== 'active') {
          return res.status(401).json({ message: 'Account is inactive. Please contact admin.' });
        }

      let profileId = null;
      if (user.role === 'student') {
        const student = await Student.findOne({ user: user._id });
        if (student) profileId = student.studentId;
      } else if (user.role === 'staff') {
        const staff = await Staff.findOne({ user: user._id });
        if (staff) profileId = staff.staffId;
      }

      const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
        expiresIn: '30d',
      });
      res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, profileId } });
      } else {
        res.status(401).json({ message: 'Invalid email or password' });
      }
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error);
    if (global.DB_ERROR || mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'Service temporarily unavailable. Please try again shortly.' });
    }
    // Details stay in the server log; the client gets nothing it could use to
    // fingerprint the stack or the query shape.
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user info
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (user) {
      let profileId = null;
      if (user.role === 'student') {
        const student = await Student.findOne({ user: user._id });
        if (student) profileId = student.studentId;
      } else if (user.role === 'staff') {
        const staff = await Staff.findOne({ user: user._id });
        if (staff) profileId = staff.staffId;
      }
      res.json({ ...user._doc, profileId });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
