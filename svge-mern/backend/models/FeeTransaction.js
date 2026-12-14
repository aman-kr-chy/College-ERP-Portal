const mongoose = require('mongoose');

const feeTransactionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['payment', 'refund', 'adjustment'],
    default: 'payment'
  },
  feeMonth: {
    type: String,
    default: 'N/A'
  },
  date: {
    type: Date,
    default: Date.now
  },
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

// Index for faster queries
feeTransactionSchema.index({ date: 1 });
feeTransactionSchema.index({ student: 1 });

module.exports = mongoose.model('FeeTransaction', feeTransactionSchema);
