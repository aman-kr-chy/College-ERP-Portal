const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Notice title is required'],
    trim: true,
  },
  content: {
    type: String,
    required: [true, 'Notice content is required'],
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  documentUrl: {
    type: String,
  },
  photoUrl: {
    type: String,
  },
  linkUrl: {
    type: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Notice', noticeSchema);
