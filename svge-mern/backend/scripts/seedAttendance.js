const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bihms-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB Connected for Seeding'))
  .catch(err => console.error(err));

async function seedAttendance() {
  try {
    const students = await Student.find({ status: 'active' });
    console.log(`Found ${students.length} active students to seed attendance for.`);
    
    const now = new Date();
    let totalRecords = 0;
    
    const subjectsList = [
      { subject: 'Anatomy', faculty: 'Dr. Smith', time: '09:00 AM' },
      { subject: 'Physiology', faculty: 'Dr. Johnson', time: '11:00 AM' },
      { subject: 'Biochemistry', faculty: 'Prof. Williams', time: '01:00 PM' },
      { subject: 'Nursing Foundation', faculty: 'Ms. Davis', time: '03:00 PM' }
    ];

    for (const student of students) {
      const attendanceBatch = [];
      
      // Past 90 days
      for (let i = 0; i < 90; i++) {
        const d = new Date();
        d.setDate(now.getDate() - i);
        d.setHours(0, 0, 0, 0); 
        
        if (d.getDay() === 0) {
          attendanceBatch.push({
            student: student._id, date: d, status: 'holiday', remarks: 'Sunday',
            subject: 'General', faculty: 'N/A', time: 'All Day'
          });
          continue;
        }
        
        // Randomly generate attendance for 4 subjects a day
        subjectsList.forEach(sub => {
          const rand = Math.random();
          let status = 'present';
          let remarks = '';
          
          if (rand > 0.82 && rand <= 0.92) status = 'absent';
          else if (rand > 0.92 && rand <= 0.98) status = 'leave';
          else if (rand > 0.98) {
            status = 'leave';
            remarks = 'Medical Leave';
          }
          
          attendanceBatch.push({
            student: student._id,
            date: d,
            status: status,
            remarks: remarks,
            subject: sub.subject,
            faculty: sub.faculty,
            time: sub.time
          });
        });
      }
      
      await Attendance.deleteMany({ student: student._id });
      await Attendance.insertMany(attendanceBatch);
      totalRecords += attendanceBatch.length;
    }
    
    console.log(`Successfully seeded ${totalRecords} subject-wise attendance records.`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding attendance:', error);
    process.exit(1);
  }
}

seedAttendance();
