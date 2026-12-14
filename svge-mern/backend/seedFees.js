const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Student = require('./models/Student');
const FeeTransaction = require('./models/FeeTransaction');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB for seeding');
    
    // Clear existing
    await FeeTransaction.deleteMany({});
    
    const students = await Student.find({ paidFees: { $gt: 0 } });
    console.log(`Found ${students.length} students with paid fees.`);

    const transactions = [];
    const now = new Date();

    students.forEach(student => {
      // Create 1-3 transactions summing up to paidFees, spread over the last 6 months
      const numTx = Math.floor(Math.random() * 3) + 1;
      let remaining = student.paidFees;

      for (let i = 0; i < numTx; i++) {
        const isLast = (i === numTx - 1);
        const amount = isLast ? remaining : Math.floor(Math.random() * (remaining * 0.7));
        remaining -= amount;

        if (amount > 0) {
          // Random date within last 6 months
          const d = new Date();
          d.setMonth(d.getMonth() - Math.floor(Math.random() * 6));
          d.setDate(Math.floor(Math.random() * 28) + 1);

          transactions.push({
            student: student._id,
            amount: amount,
            date: d,
            type: 'payment'
          });
        }
      }
    });

    await FeeTransaction.insertMany(transactions);
    console.log(`Inserted ${transactions.length} mock fee transactions!`);
    
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
