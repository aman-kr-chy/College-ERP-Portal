const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  studentId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
  },
  fatherName: {
    type: String,
  },
  fatherMobile: {
    type: String,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  aadhaarNo: {
    type: String,
  },
  course: {
    type: String,
    required: true,
  },
  studyCentre: {
    type: String,
  },
  session: {
    type: String,
  },
  semester: {
    type: String,
  },
  department: {
    type: String,
  },
  bloodGroup: {
    type: String,
  },
  dob: {
    type: Date,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
  },
  hobby: {
    type: String,
  },
  address: {
    type: String,
  },
  photo: {
    type: String, // Cloudinary URL
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active',
  },
  idCardGenerated: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  totalFees: {
    type: Number,
    default: 0
  },
  paidFees: {
    type: Number,
    default: 0
  },
  marksheets: {
    year1: { type: String, default: null },
    year2: { type: String, default: null },
    year3: { type: String, default: null },
    year4: { type: String, default: null }
  }
});

module.exports = mongoose.model('Student', studentSchema);
