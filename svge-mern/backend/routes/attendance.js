const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const PDFDocument = require('pdfkit');
const { protect, protectDownload, isStaff, isSelfOrStaff } = require('../middleware/authMiddleware');

// Resolves the owning User of a student record so a student can read their own
// attendance while remaining unable to read anyone else's.
const studentOwner = async (req) => {
  const student = await Student.findById(req.params.id).select('user');
  return student && student.user;
};

// Helper to group daily records (a student might have 5 subject records per day, we need to know if they were overall present)
const getDailyStatus = (recordsForDay) => {
  if (!recordsForDay || recordsForDay.length === 0) return 'absent';
  if (recordsForDay.some(r => r.status === 'holiday')) return 'holiday';
  
  const presentCount = recordsForDay.filter(r => r.status === 'present').length;
  const leaveCount = recordsForDay.filter(r => r.status === 'leave').length;
  const total = recordsForDay.length;
  
  if (leaveCount === total) return 'leave';
  return (presentCount / total) >= 0.5 ? 'present' : 'absent';
};

// GET /api/attendance/summary
// Fetches all students with their aggregated daily attendance data (monthly and yearly %)
router.get('/summary', protect, isStaff, async (req, res) => {
  try {
    const students = await Student.find({ status: 'active' }).select('studentId name course semester admissionDate createdAt');
    
    const summaryData = await Promise.all(students.map(async (student) => {
      const records = await Attendance.find({ student: student._id });
      
      // Group records by Date string to handle multiple subjects per day
      const dailyRecords = {};
      records.forEach(r => {
        const dateStr = new Date(r.date).toDateString();
        if (!dailyRecords[dateStr]) dailyRecords[dateStr] = [];
        dailyRecords[dateStr].push(r);
      });
      
      let totalDays = 0;
      let presentDays = 0;
      let currentMonthTotal = 0;
      let currentMonthPresent = 0;
      
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      Object.keys(dailyRecords).forEach(dateStr => {
        const dayRecords = dailyRecords[dateStr];
        const recordDate = new Date(dateStr);
        const dailyStatus = getDailyStatus(dayRecords);
        
        if (dailyStatus !== 'holiday') {
          totalDays++;
          if (dailyStatus === 'present') presentDays++;
          
          if (recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear) {
            currentMonthTotal++;
            if (dailyStatus === 'present') currentMonthPresent++;
          }
        }
      });

      const yearlyPercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 0;
      const monthlyPercentage = currentMonthTotal > 0 ? ((currentMonthPresent / currentMonthTotal) * 100).toFixed(1) : 0;

      return {
        _id: student._id,
        studentId: student.studentId,
        name: student.name,
        course: student.course,
        semester: student.semester || 'N/A',
        admissionDate: student.createdAt,
        yearlyPercentage: parseFloat(yearlyPercentage),
        monthlyPercentage: parseFloat(monthlyPercentage),
        monthlyPresent: currentMonthPresent,
        monthlyAbsent: currentMonthTotal - currentMonthPresent,
        monthlyTotal: currentMonthTotal,
        totalWorkingDays: totalDays,
        totalPresentDays: presentDays
      };
    }));
    
    res.json(summaryData);
  } catch (err) {
    console.error('Error fetching attendance summary:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/attendance/student/:id
// Admin uses this for the graph
router.get('/student/:id', protect, isSelfOrStaff(studentOwner), async (req, res) => {
  try {
    const studentId = req.params.id;
    const records = await Attendance.find({ student: studentId }).sort({ date: 1 });
    
    if (!records.length) return res.json([]);

    const dailyRecords = {};
    records.forEach(r => {
      const dateStr = new Date(r.date).toDateString();
      if (!dailyRecords[dateStr]) dailyRecords[dateStr] = [];
      dailyRecords[dateStr].push(r);
    });
    
    const monthlyStats = {};
    
    Object.keys(dailyRecords).forEach(dateStr => {
      const dayRecords = dailyRecords[dateStr];
      const dailyStatus = getDailyStatus(dayRecords);
      if (dailyStatus === 'holiday') return; 
      
      const recordDate = new Date(dateStr);
      const monthYear = `${recordDate.getFullYear()}-${String(recordDate.getMonth() + 1).padStart(2, '0')}`;
      const monthName = recordDate.toLocaleString('default', { month: 'short', year: 'numeric' });
      
      if (!monthlyStats[monthYear]) {
        monthlyStats[monthYear] = { name: monthName, sortKey: monthYear, present: 0, absent: 0, leave: 0, total: 0 };
      }
      
      monthlyStats[monthYear].total++;
      if (dailyStatus === 'present') monthlyStats[monthYear].present++;
      else if (dailyStatus === 'absent') monthlyStats[monthYear].absent++;
      else if (dailyStatus === 'leave') monthlyStats[monthYear].leave++;
    });

    const graphData = Object.values(monthlyStats).map(stat => ({
      name: stat.name,
      sortKey: stat.sortKey,
      present: stat.present,
      absent: stat.absent,
      leave: stat.leave,
      percentage: stat.total > 0 ? parseFloat(((stat.present / stat.total) * 100).toFixed(1)) : 0
    })).sort((a, b) => a.sortKey.localeCompare(b.sortKey)); 

    res.json(graphData);
  } catch (err) {
    console.error('Error fetching student attendance:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/attendance/student-dashboard/:id
// Comprehensive dashboard endpoint for students
router.get('/student-dashboard/:id', protect, isSelfOrStaff(studentOwner), async (req, res) => {
  try {
    const studentId = req.params.id;
    const records = await Attendance.find({ student: studentId }).sort({ date: -1 });
    
    // 1. Overall Summary Cards
    let totalClasses = 0, present = 0, absent = 0, leave = 0, medicalLeave = 0;
    
    records.forEach(r => {
      if (r.status !== 'holiday') {
        totalClasses++;
        if (r.status === 'present') present++;
        else if (r.status === 'absent') absent++;
        else if (r.status === 'leave') {
          leave++;
          if (r.remarks && r.remarks.toLowerCase().includes('medical')) medicalLeave++;
        }
      }
    });

    const overallPercentage = totalClasses > 0 ? parseFloat(((present / totalClasses) * 100).toFixed(1)) : 0;

    // 2. Subject-wise
    const subjectStats = {};
    records.forEach(r => {
      if (r.status === 'holiday') return;
      if (!subjectStats[r.subject]) {
        subjectStats[r.subject] = {
          subject: r.subject,
          faculty: r.faculty,
          total: 0,
          present: 0,
          absent: 0
        };
      }
      subjectStats[r.subject].total++;
      if (r.status === 'present') subjectStats[r.subject].present++;
      if (r.status === 'absent') subjectStats[r.subject].absent++;
    });
    
    const subjectWise = Object.values(subjectStats).map(s => ({
      ...s,
      percentage: s.total > 0 ? parseFloat(((s.present / s.total) * 100).toFixed(1)) : 0
    }));

    // 3. Calendar Data
    const calendar = records.map(r => ({
      date: r.date,
      status: r.status,
      subject: r.subject,
      faculty: r.faculty,
      time: r.time,
      remarks: r.remarks
    }));

    // 4. Recent
    const recent = records.slice(0, 15).map(r => ({
      _id: r._id,
      date: r.date,
      subject: r.subject,
      faculty: r.faculty,
      status: r.status,
      time: r.time
    }));

    // 5. Monthly & Yearly Graph Data (Group by Month for Area Chart)
    const monthlyStats = {};
    records.forEach(r => {
      if (r.status === 'holiday') return;
      const d = new Date(r.date);
      const mKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const mName = d.toLocaleString('default', { month: 'short' });
      if (!monthlyStats[mKey]) monthlyStats[mKey] = { name: mName, sortKey: mKey, present: 0, total: 0 };
      monthlyStats[mKey].total++;
      if (r.status === 'present') monthlyStats[mKey].present++;
    });

    const trendGraph = Object.values(monthlyStats).map(m => ({
      name: m.name,
      sortKey: m.sortKey,
      percentage: m.total > 0 ? parseFloat(((m.present / m.total) * 100).toFixed(1)) : 0
    })).sort((a, b) => a.sortKey.localeCompare(b.sortKey));

    res.json({
      summary: { totalClasses, present, absent, leave, medicalLeave, overallPercentage },
      subjectWise,
      calendar,
      recent,
      trendGraph
    });

  } catch (err) {
    console.error('Error fetching student dashboard attendance:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/attendance/batch
// Fetch students and existing attendance for a specific class/date
router.get('/batch', protect, isStaff, async (req, res) => {
  try {
    const { course, semester, date, subject } = req.query;
    
    if (!course || !semester || !date) {
      return res.status(400).json({ message: 'Course, semester, and date are required' });
    }

    const queryDate = new Date(date);
    queryDate.setHours(0, 0, 0, 0);

    // Get all active students for this course/semester
    const students = await Student.find({ course, semester, status: 'active' })
      .select('name studentId _id')
      .sort('name');

    if (students.length === 0) {
      return res.json([]);
    }

    // Get existing attendance for this specific date and subject
    const startOfDay = new Date(queryDate);
    const endOfDay = new Date(queryDate);
    endOfDay.setDate(endOfDay.getDate() + 1);

    const filter = {
      date: { $gte: startOfDay, $lt: endOfDay }
    };
    if (subject) {
      filter.subject = subject;
    }

    const existingAttendance = await Attendance.find(filter);

    const result = students.map(student => {
      const existing = existingAttendance.find(a => a.student.toString() === student._id.toString());
      return {
        student: student._id,
        name: student.name,
        enrollment: student.studentId,
        status: existing ? existing.status : 'present', // Default to present for new entries
        remarks: existing ? existing.remarks : ''
      };
    });

    res.json(result);
  } catch (err) {
    console.error('Error fetching batch attendance:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/attendance/batch
// Save or update attendance for a batch of students
router.post('/batch', protect, isStaff, async (req, res) => {
  try {
    const { date, subject, faculty, time, records } = req.body;

    if (!date || !records || !Array.isArray(records)) {
      return res.status(400).json({ message: 'Date and records array are required' });
    }

    const queryDate = new Date(date);
    queryDate.setHours(0, 0, 0, 0);
    const startOfDay = new Date(queryDate);
    const endOfDay = new Date(queryDate);
    endOfDay.setDate(endOfDay.getDate() + 1);

    const studentIds = records.map(r => r.student);

    // Delete existing records for these students on this specific date & subject
    const deleteFilter = {
      student: { $in: studentIds },
      date: { $gte: startOfDay, $lt: endOfDay }
    };
    if (subject) {
      deleteFilter.subject = subject;
    }
    await Attendance.deleteMany(deleteFilter);

    // Create new records
    const newRecords = records.map(r => ({
      student: r.student,
      date: queryDate,
      status: r.status,
      remarks: r.remarks,
      subject: subject || 'General',
      faculty: faculty || 'N/A',
      time: time || '10:00 AM'
    }));

    await Attendance.insertMany(newRecords);

    res.json({ message: 'Attendance saved successfully', count: newRecords.length });
  } catch (err) {
    console.error('Error saving batch attendance:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/attendance/student-dashboard/:id/report
// @desc    Generates a beautiful PDF report of recent attendance
router.get('/student-dashboard/:id/report', protectDownload, isSelfOrStaff(studentOwner), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const allRecords = await Attendance.find({ student: student._id }).sort({ date: -1 });
    const records = allRecords.slice(0, 30);

    let totalClasses = 0, present = 0;
    allRecords.forEach(r => {
      if (r.status !== 'holiday') {
        totalClasses++;
        if (r.status === 'present') present++;
      }
    });
    const overallPercentage = totalClasses > 0 ? parseFloat(((present / totalClasses) * 100).toFixed(1)) : 0;

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Attendance_Report_${student.studentId || 'Student'}.pdf"`);
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    
    doc.pipe(res);

    const logoPath = require('path').join(__dirname, '../../frontend/public/logo.jpg');

    const drawBackground = () => {
      // Page Borders
      doc.rect(20, 20, 555, 802).lineWidth(2).stroke('#1e3a8a');
      doc.rect(24, 24, 547, 794).lineWidth(1).stroke('#94a3b8');

      // Background Watermark
      try {
        if (require('fs').existsSync(logoPath)) {
          doc.save();
          doc.opacity(0.05);
          doc.image(logoPath, 150, 250, { width: 300 });
          doc.restore();
        }
      } catch (e) {}
    };

    doc.on('pageAdded', drawBackground);
    drawBackground();

    // Header Logo
    try {
      if (require('fs').existsSync(logoPath)) {
        doc.save();
        doc.circle(70, 70, 35).clip();
        doc.image(logoPath, 35, 35, { width: 70 });
        doc.restore();
      }
    } catch(e) {}

    // Header Text
    doc.fillColor('#172554').fontSize(14).font('Helvetica-Bold')
       .text('BIHAR INSTITUTE OF HEALTH & MANAGEMENT STUDIES', 120, 50, { width: 400, align: 'center' });
    doc.fillColor('#475569').fontSize(10).font('Helvetica')
       .text('Recognized by Govt. of Bihar & Indian Nursing Council', 120, 70, { width: 400, align: 'center' });
    
    // Title
    doc.moveDown(2);
    doc.fillColor('#1e40af').fontSize(16).font('Helvetica-Bold')
       .text('ATTENDANCE REPORT', { align: 'center', underline: true });
    
    doc.moveDown(2);

    // Student Info
    doc.fillColor('#000000').fontSize(10).font('Helvetica-Bold').text('Student Name: ', 50, doc.y, { continued: true })
       .font('Helvetica').text(student.name);
    doc.font('Helvetica-Bold').text('Enrollment No: ', 300, doc.y - 12, { continued: true })
       .font('Helvetica').text(student.studentId || 'N/A');
    
    doc.moveDown();
    doc.font('Helvetica-Bold').text('Course: ', 50, doc.y, { continued: true })
       .font('Helvetica').text(student.course || 'N/A');
    doc.font('Helvetica-Bold').text('Semester/Year: ', 300, doc.y - 12, { continued: true })
       .font('Helvetica').text(student.semester || 'N/A');

    doc.moveDown();
    doc.font('Helvetica-Bold').fillColor('#000000').text('Overall Attendance: ', 50, doc.y, { continued: true })
       .fillColor(overallPercentage >= 75 ? '#10b981' : '#ef4444').text(`${overallPercentage}%`);

    doc.moveDown(2);

    // Table Header
    const tableTop = doc.y + 10;
    doc.rect(50, tableTop, 495, 20).fill('#f1f5f9');
    doc.fillColor('#334155').fontSize(10).font('Helvetica-Bold');
    doc.text('Date', 55, tableTop + 5);
    doc.text('Time', 130, tableTop + 5);
    doc.text('Subject', 200, tableTop + 5);
    doc.text('Faculty', 350, tableTop + 5);
    doc.text('Status', 480, tableTop + 5);

    doc.lineWidth(1).strokeColor('#cbd5e1').moveTo(50, tableTop + 20).lineTo(545, tableTop + 20).stroke();

    // Table Rows
    let y = tableTop + 25;
    doc.font('Helvetica').fontSize(9);

    records.forEach((record, i) => {
      if (y > 750) {
        doc.addPage();
        y = 50;
      }
      
      const rowColor = i % 2 === 0 ? '#ffffff' : '#f8fafc';
      doc.rect(50, y - 5, 495, 20).fill(rowColor);
      
      doc.fillColor('#475569');
      doc.text(new Date(record.date).toLocaleDateString(), 55, y);
      doc.text(record.time || 'N/A', 130, y);
      doc.text(record.subject || 'N/A', 200, y);
      doc.text(record.faculty || 'N/A', 350, y);
      
      let statusColor = '#ef4444'; // absent
      if (record.status === 'present') statusColor = '#10b981';
      else if (record.status === 'leave' || record.status === 'holiday') statusColor = '#f59e0b';
      
      doc.fillColor(statusColor).font('Helvetica-Bold').text(record.status.toUpperCase(), 480, y);
      doc.font('Helvetica');
      
      y += 20;
    });

    // Director Signature Block
    y += 50; 
    if (y > 720) { 
      doc.addPage();
      y = 100;
    }
    
    // Draw signature line and text on the right side
    doc.lineWidth(1).strokeColor('#000000').moveTo(400, y).lineTo(520, y).stroke();
    doc.fillColor('#000000').fontSize(10).font('Helvetica-Bold').text('Director', 400, y + 10, { width: 120, align: 'center' });

    doc.end();
  } catch (error) {
    console.error('PDF Error:', error);
    res.status(500).json({ message: 'Server error generating PDF' });
  }
});

module.exports = router;
