const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  course: { type: String, required: true },
  qualification: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  message: { type: String },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  dob: { type: Date },
  hobby: { type: String },
  bloodGroup: { type: String },
  parentName: { type: String },
  parentMobile: { type: String },
  parentEmail: { type: String },
  marksheet10th: { type: String, required: true },
  marksheet12th: { type: String, required: true },
  graduationMarksheet: { type: String },
  aadharCard: { type: String },
  photo: { type: String, required: true },
  signature: { type: String, required: true },
  status: { type: String, enum: ['pending', 'reviewed', 'accepted', 'rejected', 'contacted', 'successfully'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
