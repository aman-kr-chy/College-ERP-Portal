const express = require('express');
const router = express.Router();
const Visitor = require('../models/Visitor');

// @route   GET /api/analytics/visitor-count
// @desc    Increment and get visitor count
// @access  Public
router.get('/visitor-count', async (req, res) => {
  try {
    let visitor = await Visitor.findOne();
    if (!visitor) {
      visitor = new Visitor({ count: 1 });
    } else {
      visitor.count += 1;
    }
    await visitor.save();
    res.json({ count: visitor.count });
  } catch (err) {
    console.error('Visitor count error:', err.message);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
