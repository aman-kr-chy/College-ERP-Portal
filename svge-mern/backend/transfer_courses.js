const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('c:/Users/Aman kumar/OneDrive/Desktop/ERP/svge-mern/backend/models/Course.js');

dotenv.config({ path: 'c:/Users/Aman kumar/OneDrive/Desktop/ERP/svge-mern/backend/.env' });

const transferCourses = async () => {
  try {
    console.log('Connecting to local MongoDB...');
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bihms-db');
    console.log('Connected to local MongoDB.');

    const courses = await Course.find().lean();
    console.log(`Found ${courses.length} courses in local database.`);

    if (courses.length === 0) {
      console.log('No courses to transfer.');
      process.exit(0);
    }

    let successCount = 0;
    for (const course of courses) {
      delete course._id;
      delete course.__v;
      delete course.createdAt;
      delete course.updatedAt;

      const response = await fetch('https://bihms-bihar-three.vercel.app/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(course)
      });

      if (response.ok) {
        console.log(`Successfully uploaded: ${course.name}`);
        successCount++;
      } else {
        const errorText = await response.text();
        console.error(`Failed to upload ${course.name}: ${response.status} ${errorText}`);
      }
    }

    console.log(`\nTransfer complete! Successfully uploaded ${successCount}/${courses.length} courses.`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

transferCourses();
