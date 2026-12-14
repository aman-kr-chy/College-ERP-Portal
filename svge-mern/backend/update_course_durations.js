const mongoose = require('mongoose');
require('dotenv').config();
const Course = require('./models/Course');

const courseDurations = {
  'B.Sc.Nursing': '4 Years',
  'B.Sc Nursing': '4 Years',
  'GNM': '3 Years + 6 Months Internship',
  'ANM': '2 Years',
  'B.Pharma': '4 Years',
  'D.Pharma': '2 Years',
  'BPT': '4½ Years',
  'DPT': '2 Years',
  'BMLT': '3 Years',
  'DMLT': '2 Years',
  'BMRT': '4 Years',
  'BRIT': '4 Years',
  'DRIT': '2 Years',
  'BOTT': '4 Years',
  'DOTA': '2 Years',
  'BBA': '3 Years (6 Semesters)',
  'MBA': '2 Years (4 Semesters)',
  'BCA': '3 Years (6 Semesters)',
  'MCA': '2 Years (4 Semesters)',
  'B.Tech': '4 Years (8 Semesters)',
  'BA': '3 Years',
  'B.Sc': '3 Years',
  'LLB': '3 Years',
  'Agriculture': '4 Years',
  'Diploma': '1-3 Years',
  'Advance Diploma': '1-2 Years',
  'Polytechnic': '3 Years (6 Semesters)',
  'Other': 'Variable'
};

const defaultDepartment = 'General';

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    // 1. Update existing courses
    const courses = await Course.find();
    for (let course of courses) {
      if (courseDurations[course.name]) {
        course.duration = courseDurations[course.name];
        await course.save();
        console.log(`Updated ${course.name} to ${course.duration}`);
      }
    }

    // 2. Add missing courses that the user requested
    const requestedCourses = [
      'B.Sc.Nursing', 'GNM', 'ANM', 'BBA', 'MBA', 'Diploma', 'Advance Diploma',
      'Polytechnic', 'DMLT', 'BMLT', 'DOTA', 'BOTT', 'DPT', 'BPT', 'DRIT', 'BRIT'
    ];

    for (let courseName of requestedCourses) {
      const exists = await Course.findOne({ name: courseName });
      if (!exists) {
        // Also check if they exist under a slightly different name
        if (courseName === 'B.Sc.Nursing') {
            const altExists = await Course.findOne({ name: 'B.Sc Nursing' });
            if (altExists) {
                altExists.name = 'B.Sc.Nursing';
                await altExists.save();
                console.log(`Renamed B.Sc Nursing to B.Sc.Nursing`);
                continue;
            }
        }

        const newCourse = new Course({
          name: courseName,
          code: courseName.toUpperCase().replace(/[^A-Z0-9]/g, ''),
          duration: courseDurations[courseName] || '3 Years',
          department: defaultDepartment,
          status: 'active'
        });
        await newCourse.save();
        console.log(`Added new course ${courseName} with duration ${newCourse.duration}`);
      }
    }

    console.log('Finished updating course durations.');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
