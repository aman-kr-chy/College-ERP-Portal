const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect, isStaff } = require('../middleware/authMiddleware');

router.post('/', protect, isStaff, async (req, res) => {
  try {
    const { name, code, description, duration, department } = req.body;
    const existingCourse = await Course.findOne({ code });
    if (existingCourse) return res.status(400).json({ message: 'Course Code already exists' });

    const newCourse = new Course(req.body);
    const savedCourse = await newCourse.save();
    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Public route to get active course names
router.get('/public', async (req, res) => {
  try {
    const courses = await Course.find({ status: 'active' }).sort({ name: 1 }).select('name').lean();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 }).lean();
    const Student = require('../models/Student');
    
    // Add enrolled student count to each course
    const coursesWithCount = await Promise.all(courses.map(async (course) => {
      const count = await Student.countDocuments({ course: course.name });
      return {
        ...course,
        enrolledCount: count
      };
    }));
    
    res.json(coursesWithCount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, isStaff, async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedCourse) return res.status(404).json({ message: 'Course not found' });
    res.json(updatedCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', protect, isStaff, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json({ message: 'Course removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
