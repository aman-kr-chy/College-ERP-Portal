const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const FeeTransaction = require('./models/FeeTransaction');
  const Student = require('./models/Student');
  
  await FeeTransaction.deleteMany({ amount: { $gt: 500000 } });
  await Student.updateMany({ paidFees: { $gt: 500000 } }, { $set: { paidFees: 50000, totalFees: 60000 } });
  
  console.log('Cleaned up outlier fees');
  process.exit(0);
});
