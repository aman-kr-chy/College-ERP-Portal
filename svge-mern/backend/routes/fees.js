const express = require('express');
const router = express.Router();
const FeeTransaction = require('../models/FeeTransaction');
const { protect, isStaff } = require('../middleware/authMiddleware');

// @route   GET /api/fees/stats
// @desc    Get monthly and yearly fee collection stats
router.get('/stats', protect, isStaff, async (req, res) => {
  try {
    const transactions = await FeeTransaction.find().populate('student').sort({ date: 1 });

    const monthlyStats = {};
    const yearlyStats = {};

    transactions.forEach(t => {
      // only sum payments and ensure the student still exists
      if (t.type !== 'payment' || !t.student) return;

      const d = new Date(t.date);
      
      // Monthly Grouping
      const mKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const mName = d.toLocaleString('default', { month: 'short', year: 'numeric' });
      
      if (!monthlyStats[mKey]) {
        monthlyStats[mKey] = { name: mName, sortKey: mKey, amount: 0 };
      }
      monthlyStats[mKey].amount += t.amount;

      // Yearly Grouping
      const yKey = `${d.getFullYear()}`;
      if (!yearlyStats[yKey]) {
        yearlyStats[yKey] = { name: yKey, sortKey: yKey, amount: 0 };
      }
      yearlyStats[yKey].amount += t.amount;
    });

    const monthlyGraph = Object.values(monthlyStats).sort((a, b) => a.sortKey.localeCompare(b.sortKey));
    const yearlyGraph = Object.values(yearlyStats).sort((a, b) => a.sortKey.localeCompare(b.sortKey));

    res.json({
      monthly: monthlyGraph,
      yearly: yearlyGraph
    });
  } catch (error) {
    console.error('Error fetching fee stats:', error);
    res.status(500).json({ message: 'Server error fetching fee stats' });
  }
});

module.exports = router;
