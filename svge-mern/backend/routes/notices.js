const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');
const { protect, isAdmin } = require('../middleware/authMiddleware');
const { uploadAny } = require('../utils/cloudinary');

// @route   GET /api/notices/active
// @desc    Get active notices (Public)
router.get('/active', async (req, res) => {
  try {
    const activeNotices = await Notice.find({ isActive: true }).sort({ createdAt: -1 }).lean();
    res.json(activeNotices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/notices
// @desc    Get all notices (Admin only)
router.get('/', protect, isAdmin, async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 }).lean();
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/notices
// @desc    Create a new notice (Admin only)
router.post('/', protect, isAdmin, uploadAny.fields([{ name: 'document', maxCount: 1 }, { name: 'photo', maxCount: 1 }]), async (req, res) => {
  try {
    const { title, content, isActive, linkUrl } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const newNotice = new Notice({
      title,
      content,
      isActive: isActive !== undefined ? isActive === 'true' || isActive === true : true,
      linkUrl: linkUrl || undefined,
    });

    const getFileUrl = (file) => {
      if (file.path && file.path.startsWith('http')) return file.path;
      return `${process.env.BASE_URL || 'http://localhost:5000'}/uploads/${file.filename}`;
    };

    if (req.files) {
      if (req.files['document'] && req.files['document'][0]) {
        newNotice.documentUrl = getFileUrl(req.files['document'][0]);
      }
      if (req.files['photo'] && req.files['photo'][0]) {
        newNotice.photoUrl = getFileUrl(req.files['photo'][0]);
      }
    }

    const savedNotice = await newNotice.save();
    res.status(201).json(savedNotice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/notices/:id
// @desc    Update a notice (Admin only)
router.put('/:id', protect, isAdmin, uploadAny.fields([{ name: 'document', maxCount: 1 }, { name: 'photo', maxCount: 1 }]), async (req, res) => {
  try {
    const { title, content, isActive, linkUrl } = req.body;
    const notice = await Notice.findById(req.params.id);
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }

    if (title !== undefined) notice.title = title;
    if (content !== undefined) notice.content = content;
    if (isActive !== undefined) notice.isActive = isActive === 'true' || isActive === true;
    if (linkUrl !== undefined) notice.linkUrl = linkUrl;

    const getFileUrl = (file) => {
      if (file.path && file.path.startsWith('http')) return file.path;
      return `${process.env.BASE_URL || 'http://localhost:5000'}/uploads/${file.filename}`;
    };

    if (req.files) {
      if (req.files['document'] && req.files['document'][0]) {
        notice.documentUrl = getFileUrl(req.files['document'][0]);
      }
      if (req.files['photo'] && req.files['photo'][0]) {
        notice.photoUrl = getFileUrl(req.files['photo'][0]);
      }
    }

    const updatedNotice = await notice.save();
    res.json(updatedNotice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/notices/:id
// @desc    Delete a notice (Admin only)
router.delete('/:id', protect, isAdmin, async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }

    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notice removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
