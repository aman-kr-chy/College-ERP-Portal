const express = require('express');
const router = express.Router();
const Department = require('../models/Department');
const { protect, isStaff } = require('../middleware/authMiddleware');

router.post('/', protect, isStaff, async (req, res) => {
  try {
    const { name, code, headOfDepartment, description } = req.body;
    const existingDept = await Department.findOne({ code });
    if (existingDept) return res.status(400).json({ message: 'Department Code already exists' });

    const newDept = new Department(req.body);
    const savedDept = await newDept.save();
    res.status(201).json(savedDept);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const depts = await Department.find().sort({ createdAt: -1 });
    res.json(depts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, isStaff, async (req, res) => {
  try {
    const updatedDept = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedDept) return res.status(404).json({ message: 'Department not found' });
    res.json(updatedDept);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', protect, isStaff, async (req, res) => {
  try {
    const dept = await Department.findByIdAndDelete(req.params.id);
    if (!dept) return res.status(404).json({ message: 'Department not found' });
    res.json({ message: 'Department removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
