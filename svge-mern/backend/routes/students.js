const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const User = require('../models/User');
const { protect, protectDownload, isStaff, isSelfOrStaff } = require('../middleware/authMiddleware');

// Resolves the owning User of a student record, so a student can fetch their
// own ID card / receipt but not another student's.
const studentOwner = async (req) => {
  const student = await Student.findById(req.params.id).select('user');
  return student && student.user;
};
const { upload } = require('../utils/cloudinary');
const bcrypt = require('bcryptjs');
const PDFDocument = require('pdfkit');
const sendEmail = require('../utils/sendEmail');
const path = require('path');

// @route   GET /api/students/verify/:studentId
// @desc    Public verification of a student
router.get('/verify/:studentId', async (req, res) => {
  try {
    const { session } = req.query;
    
    // Construct the query. Ensure both studentId and session match.
    const query = { studentId: req.params.studentId };
    if (session) {
      query.session = session;
    }
    
    const student = await Student.findOne(query);
    if (!student) {
      return res.status(404).json({ message: 'No student found with this Enrollment No. for the selected Session.' });
    }
    
    // Fetch attendance summary
    const Attendance = require('../models/Attendance');
    const records = await Attendance.find({ student: student._id });
    
    const dailyRecords = {};
    records.forEach(r => {
      const dateStr = new Date(r.date).toDateString();
      if (!dailyRecords[dateStr]) dailyRecords[dateStr] = [];
      dailyRecords[dateStr].push(r);
    });
    
    let totalWorkingDays = 0;
    let totalPresent = 0;
    
    Object.keys(dailyRecords).forEach(dateStr => {
      const dayRecords = dailyRecords[dateStr];
      if (dayRecords.some(r => r.status === 'holiday')) return;
      const presentCount = dayRecords.filter(r => r.status === 'present').length;
      const leaveCount = dayRecords.filter(r => r.status === 'leave').length;
      const total = dayRecords.length;
      
      let dailyStatus = 'absent';
      if (leaveCount === total) dailyStatus = 'leave';
      else if ((presentCount / total) >= 0.5) dailyStatus = 'present';
      
      totalWorkingDays++;
      if (dailyStatus === 'present') totalPresent++;
    });
    
    const attendancePercentage = totalWorkingDays > 0 ? ((totalPresent / totalWorkingDays) * 100).toFixed(1) : 0;

    
    // Return all public-safe verification details
    res.json({
      studentId: student.studentId,
      name: student.name,
      course: student.course,
      status: student.status,
      photo: student.photo,
      fatherName: student.fatherName,
      email: student.email,
      phone: student.phone,
      semester: student.semester,
      department: student.department,
      bloodGroup: student.bloodGroup,
      dob: student.dob,
      gender: student.gender,
      hobby: student.hobby,
      address: student.address,
      studyCentre: student.studyCentre,
      session: student.session,
      marksheets: student.marksheets,
      attendance: {
        totalDays: totalWorkingDays,
        presentDays: totalPresent,
        percentage: attendancePercentage
      },
      fee: {
        totalFees: student.totalFees || 0,
        paidFees: student.paidFees || 0,
        dueFees: Math.max(0, (student.totalFees || 0) - (student.paidFees || 0))
      }
    });
  } catch (error) {
    console.error('Error verifying student:', error);
    res.status(500).json({ message: 'Server error during verification' });
  }
});

// @route   POST /api/students
// @desc    Add new student (Admin only)
router.post('/', protect, isStaff, upload.single('photo'), async (req, res) => {
  try {
    const { name, email, phone, course, session, semester, department, bloodGroup, dob, gender, hobby, address, studentId, password, fatherName, fatherMobile, studyCentre, aadhaarNo } = req.body;
    
    // Check if studentId already exists
    const existingStudent = await Student.findOne({ studentId });
    if (existingStudent) return res.status(400).json({ message: 'Student ID already exists' });

    // Determine default password (DOB in DDMMYYYY format)
    let finalPassword = password;
    if (!finalPassword) {
      if (dob) {
        const parts = dob.split('-');
        if (parts.length === 3) {
          finalPassword = `${parts[2]}${parts[1]}${parts[0]}`; // Convert YYYY-MM-DD to DDMMYYYY
        } else {
          finalPassword = dob;
        }
      } else {
        finalPassword = 'password123';
      }
    }

    // Create User account for student
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(finalPassword, salt);
    
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: 'student'
    });
    const savedUser = await user.save();

    const newStudent = new Student({
      user: savedUser._id,
      studentId,
      name,
      email,
      phone,
      course,
      session,
      semester,
      department,
      bloodGroup,
      dob,
      gender,
      hobby,
      address,
      fatherName,
      fatherMobile,
      studyCentre,
      aadhaarNo,
      photo: req.file ? (req.file.path.startsWith('http') ? req.file.path : `/uploads/${req.file.filename}`) : ''
    });

    const savedStudent = await newStudent.save();

    // Send Welcome Email to the Student
    if (email) {
      const emailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="background-color: #1e3a8a; padding: 30px 20px; text-align: center;">
            <img src="${process.env.CLIENT_URL || 'https://bihms.in'}/logo.jpg" alt="BIHMS Logo" style="width: 100px; height: 100px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 2px 4px rgba(0,0,0,0.2); object-fit: cover; background-color: #ffffff;" />
            <h1 style="color: #ffffff; margin: 15px 0 0 0; font-size: 24px; font-weight: 600; letter-spacing: 0.5px;">Welcome to BIHMS</h1>
          </div>
          
          <div style="padding: 30px;">
            <h2 style="color: #1e293b; font-size: 20px; margin-top: 0;">Dear ${name},</h2>
            <p style="color: #475569; font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
              Welcome to <strong>Bihar Institute of Health & Management Studies (BIHMS)</strong>! You have been successfully enrolled in the <strong>${course}</strong> course.
            </p>
            
            <div style="background-color: #f8fafc; border-left: 4px solid #10b981; padding: 20px; margin-bottom: 25px; border-radius: 0 8px 8px 0;">
              <p style="color: #334155; font-style: italic; margin: 0; font-size: 16px; line-height: 1.5;">
                "Education is the passport to the future, for tomorrow belongs to those who prepare for it today."
              </p>
            </div>
            
            <h3 style="color: #0f172a; font-size: 18px; margin-bottom: 15px;">Your Portal Credentials</h3>
            <p style="color: #475569; font-size: 15px; margin-bottom: 15px;">Please use the following credentials to access the Student ERP Portal:</p>
            
            <table style="width: 100%; border-collapse: collapse; background-color: #f1f5f9; border-radius: 8px; overflow: hidden; margin-bottom: 20px;">
              <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 120px; font-weight: 600;">Login Link</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 700;"><a href="${process.env.CLIENT_URL || 'https://bihms.in'}/login" style="color: #2563eb; text-decoration: none;">Student Portal</a></td>
              </tr>
              <tr>
                <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Student ID</td>
                <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 700;">${studentId}</td>
              </tr>
              <tr>
                <td style="padding: 12px 15px; color: #64748b; font-weight: 600;">Password</td>
                <td style="padding: 12px 15px; color: #0f172a; font-weight: 700;">${finalPassword}</td>
              </tr>
            </table>
            
            <p style="color: #ef4444; font-size: 14px; margin-bottom: 30px; padding: 10px; background-color: #fef2f2; border-radius: 6px; border: 1px solid #fecaca;">
              <strong>Note:</strong> Please log in to your portal to view your Fee Records, download your ID Card, and stay up to date.
            </p>
            
            <div style="border-top: 1px solid #e2e8f0; padding-top: 20px;">
              <p style="color: #64748b; font-size: 15px; margin: 0;">Best Regards,</p>
              <p style="color: #0f172a; font-weight: 600; font-size: 16px; margin: 5px 0 0 0;">BIHMS Institute Administration</p>
              <p style="color: #64748b; font-size: 14px; margin: 2px 0 0 0;">Bihar Institute of Health & Management Studies</p>
            </div>
          </div>
        </div>
      `;

      await sendEmail({
        email: email,
        subject: 'Welcome to BIHMS Institute - Your Enrollment Details',
        html: emailHtml
      });
    }

    // Send notification email to Owner/Admin
    if (process.env.SMTP_USER) {
      const adminEmailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="background-color: #0369a1; padding: 25px 20px; text-align: center;">
            <img src="${process.env.CLIENT_URL || 'https://bihms.in'}/logo.jpg" alt="BIHMS Logo" style="width: 80px; height: 80px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 2px 4px rgba(0,0,0,0.2); object-fit: cover; background-color: #ffffff; margin-bottom: 15px;" />
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 0.5px;">New Student Registered</h1>
            <p style="color: #bae6fd; margin: 5px 0 0 0; font-size: 15px;">A new student has been successfully added to the system.</p>
          </div>
          
          <div style="padding: 30px;">
            <h3 style="color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; margin-top: 0;">Academic Details</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; width: 40%; font-weight: 600;">Student ID</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${studentId || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Course</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${course || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Session</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${session || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Semester</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${semester || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Study Centre</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${studyCentre || 'N/A'}</td></tr>
            </table>

            <h3 style="color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Personal Details</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; width: 40%; font-weight: 600;">Full Name</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${name || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Father's Name</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${fatherName || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Date of Birth</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${dob || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Gender</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${gender || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Blood Group</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${bloodGroup || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Aadhaar No</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${aadhaarNo || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Hobby</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${hobby || 'N/A'}</td></tr>
            </table>

            <h3 style="color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Contact Information</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; width: 40%; font-weight: 600;">Email Address</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${email || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Phone Number</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${phone || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Father's Mobile</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${fatherMobile || 'N/A'}</td></tr>
              <tr><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Address</td><td style="padding: 12px 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${address || 'N/A'}</td></tr>
            </table>

            <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; text-align: center; margin-top: 30px; border: 1px solid #e2e8f0;">
              <p style="margin: 0; color: #64748b; font-size: 14px;">This is an automated notification from the BIHMS ERP System.</p>
            </div>
          </div>
        </div>
      `;

      await sendEmail({
        email: process.env.SMTP_USER,
        subject: `New Student Registration: ${name}`,
        html: adminEmailHtml
      });
    }

    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/students
// @desc    Get all students
router.get('/', protect, isStaff, async (req, res) => {
  try {
    const query = {};
    if (req.query.course) {
      query.course = req.query.course;
    }
    const students = await Student.find(query).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/students/me
// @desc    Get current student profile
router.get('/me', protect, async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user.id });
    if (student) {
      res.json(student);
    } else {
      res.status(404).json({ message: 'Student profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/students/:id
// @desc    Get single student
router.get('/:id', protect, isSelfOrStaff(studentOwner), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (student) res.json(student);
    else res.status(404).json({ message: 'Student not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/students/:id
// @desc    Update student (Admin only)
router.put('/:id', protect, isStaff, upload.single('photo'), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const updates = { ...req.body };
    // Never let request data repoint a student at a different login account or
    // overwrite identifiers — that would be a straight account-takeover primitive.
    delete updates._id;
    delete updates.user;
    delete updates.role;
    if (req.file) updates.photo = req.file.path.startsWith('http') ? req.file.path : `/uploads/${req.file.filename}`;

    // Fee transaction tracking logic
    if (updates.paidFees && Number(updates.paidFees) > (student.paidFees || 0)) {
      const amountPaid = Number(updates.paidFees) - (student.paidFees || 0);
      const FeeTransaction = require('../models/FeeTransaction');
      await FeeTransaction.create({
        student: student._id,
        amount: amountPaid,
        feeMonth: updates.feeMonth || 'N/A',
        date: new Date(),
        recordedBy: req.user._id
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/students/:id
// @desc    Delete student (Admin only)
router.delete('/:id', protect, isStaff, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // Delete associated user
    await User.findByIdAndDelete(student.user);
    // Delete associated fee transactions
    const FeeTransaction = require('../models/FeeTransaction');
    await FeeTransaction.deleteMany({ student: req.params.id });
    // Delete student
    await Student.findByIdAndDelete(req.params.id);

    res.json({ message: 'Student removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/students/:id/idcard
// @desc    Download Student ID Card as PDF
router.get('/:id/idcard', protectDownload, isSelfOrStaff(studentOwner), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const doc = new PDFDocument({ size: [480, 300], margin: 0 });
    
    res.setHeader('Content-disposition', `attachment; filename=ID_${student.studentId}.pdf`);
    res.setHeader('Content-type', 'application/pdf');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

    doc.pipe(res);

    // Draw background and border
    doc.rect(0, 0, 480, 300).fill('#ffffff');
    doc.rect(5, 5, 470, 290).lineWidth(1).stroke('#e2e8f0');
    
    // Header Logo
    const logoPath = require('path').join(__dirname, '../../frontend/public/logo.jpg');
    try {
      if (require('fs').existsSync(logoPath)) {
        doc.save();
        doc.circle(50, 50, 35).clip(); // center X:50, center Y:50, radius:35
        doc.image(logoPath, 15, 15, { width: 70 }); // maintain aspect ratio, width 70
        doc.restore();
      } else {
        doc.fillColor('#1e3a8a').fontSize(14).font('Helvetica-Bold').text('SVIECCE', 20, 40);
      }
    } catch(e) {}

    // Institute Name
    doc.fillColor('#172554').fontSize(12).font('Helvetica-Bold')
       .text('BIHAR INSTITUTE OF HEALTH & MANAGEMENT STUDIES', 85, 34, { width: 380, align: 'center' });
       
    doc.fillColor('#800000').fontSize(10).font('Helvetica-BoldOblique')
       .text('— A Unit of Ecoglow Education Foundation —', 85, 50, { width: 380, align: 'center' });
       
    // Remove Badges/Sub-header box and Regd Text
    // Faint Watermark (Identity Card)
    doc.save();
    doc.fillColor('#f8fafc').fontSize(45).font('Helvetica-Bold')
       .text('IDENTITY CARD', 0, 160, { width: 480, align: 'center' });
    doc.restore();

    // Student Fields (Left Side)
    const startY = 110;
    const lineSpacing = 22;
    const labelX = 30;
    const colonX = 110;
    const valueX = 120;
    const maxValWidth = 220;

    doc.fontSize(10).font('Helvetica-Bold');

    // REGS. NO.
    doc.fillColor('#1e3a8a').text('REGS. NO.', labelX, startY);
    doc.text(':', colonX, startY);
    doc.fillColor('#dc2626').text(student.studentId || 'N/A', valueX, startY, { width: maxValWidth });

    // NAME
    doc.fillColor('#1e3a8a').text('NAME', labelX, startY + lineSpacing);
    doc.text(':', colonX, startY + lineSpacing);
    doc.fillColor('#dc2626').text(student.name || 'N/A', valueX, startY + lineSpacing, { width: maxValWidth });

    // FATHER'S NAME
    doc.fillColor('#1e3a8a').text("FATHER'S NAME", labelX, startY + lineSpacing * 2);
    doc.text(':', colonX, startY + lineSpacing * 2);
    doc.fillColor('#dc2626').text(student.fatherName || 'N/A', valueX, startY + lineSpacing * 2, { width: maxValWidth });

    // D.O.B.
    const dobString = student.dob ? new Date(student.dob).toLocaleDateString('en-GB') : 'N/A';
    doc.fillColor('#1e3a8a').text('D.O.B.', labelX, startY + lineSpacing * 3);
    doc.text(':', colonX, startY + lineSpacing * 3);
    doc.fillColor('#dc2626').text(dobString, valueX, startY + lineSpacing * 3, { width: maxValWidth });

    // COURSE
    doc.fillColor('#1e3a8a').text('COURSE', labelX, startY + lineSpacing * 4);
    doc.text(':', colonX, startY + lineSpacing * 4);
    doc.fillColor('#dc2626').font('Helvetica-Oblique').text(`(${student.course || 'N/A'})`, valueX, startY + lineSpacing * 4, { width: maxValWidth });

    // MOBILE
    let mobileY = startY + lineSpacing * 5;
    // Adjust mobile Y if course takes two lines
    const courseHeight = doc.heightOfString(`(${student.course || 'N/A'})`, { width: maxValWidth, font: 'Helvetica-Oblique', size: 10 });
    if (courseHeight > 15) {
        mobileY += (courseHeight - 12);
    }
    
    doc.font('Helvetica-Bold');
    doc.fillColor('#1e3a8a').text('MOBILE', labelX, mobileY);
    doc.text(':', colonX, mobileY);
    doc.fillColor('#dc2626').text(student.phone || 'N/A', valueX, mobileY);

    // Student Photo (Right Side)
    const photoX = 360;
    const photoY = 85;
    const photoW = 90;
    const photoH = 115;
    
    let photoAdded = false;
    if (student.photo) {
      try {
        let imageToDraw;
        if (student.photo.startsWith('http')) {
           imageToDraw = await new Promise((resolve, reject) => {
             const protocol = student.photo.startsWith('https') ? require('https') : require('http');
             protocol.get(student.photo, (response) => {
                if (response.statusCode === 200) {
                   const chunks = [];
                   response.on('data', chunk => chunks.push(chunk));
                   response.on('end', () => resolve(Buffer.concat(chunks)));
                } else {
                   reject(new Error('Failed to fetch'));
                }
             }).on('error', reject);
           });
        } else if (student.photo.startsWith('/uploads/')) {
           const fs = require('fs');
           const photoPath = require('path').join(__dirname, '..', student.photo);
           if (fs.existsSync(photoPath)) {
             imageToDraw = fs.readFileSync(photoPath);
           }
        }

        if (imageToDraw) {
          doc.image(imageToDraw, photoX, photoY, { width: photoW, height: photoH });
          doc.rect(photoX, photoY, photoW, photoH).lineWidth(1.5).stroke('#cbd5e1');
          photoAdded = true;
        }
      } catch (err) {
        console.error("Error fetching photo for PDF:", err);
      }
    }

    if (!photoAdded) {
      doc.rect(photoX, photoY, photoW, photoH).fillAndStroke('#f1f5f9', '#cbd5e1');
      doc.fillColor('#94a3b8').fontSize(9).font('Helvetica').text('No Photo', photoX, photoY + 50, { width: photoW, align: 'center' });
    }

    // Signature
    const signaturePath = require('path').join(__dirname, '../../frontend/public/signature.png');
    try {
      if (require('fs').existsSync(signaturePath)) {
        doc.image(signaturePath, 360, 215, { width: 90 });
      }
    } catch(err) {}

    // Stamp
    const stampPath = require('path').join(__dirname, '../../frontend/public/stamp1.png');
    try {
      if (require('fs').existsSync(stampPath)) {
        doc.save();
        doc.circle(417.5, 212.5, 32.5).clip();
        doc.image(stampPath, 385, 180, { width: 65 });
        doc.restore();
      }
    } catch(err) {}
    
    doc.fillColor('#0f172a').fontSize(8).font('Helvetica-Bold').text('DIRECTOR SIGNATURE', 345, 252, { width: 120, align: 'center' });

    // Footer - Study Centre Design
    doc.rect(5, 265, 470, 30).fill('#1e3a8a');
    doc.fillColor('#ffffff').fontSize(8.5).font('Helvetica-Bold')
       .text('Address : ANKOPUR YAKUBPUR MAHARAJGANJ LAHERIASARAI DARBHANGA 846001, BIHAR | Mob: 7531960128', 5, 275, { width: 470, align: 'center' });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/students/:id/feereceipt
// @desc    Download Student Fee Receipt as PDF
router.get('/:id/feereceipt', protectDownload, isSelfOrStaff(studentOwner), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    
    res.setHeader('Content-disposition', `attachment; filename=FeeReceipt_${student.studentId}.pdf`);
    res.setHeader('Content-type', 'application/pdf');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

    doc.pipe(res);

    const logoPath = require('path').join(__dirname, '../../frontend/public/logo.jpg');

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
    } catch(e) {}

    // Header Background
    doc.rect(24, 24, 547, 95).fill('#f8fafc');

    // Header Logo
    try {
      if (require('fs').existsSync(logoPath)) {
        doc.save();
        doc.circle(75, 70, 30).clip();
        doc.image(logoPath, 45, 40, { width: 60 });
        doc.restore();
      }
    } catch(e) {}

    // Header Text
    doc.fillColor('#1e3a8a').fontSize(17).font('Helvetica-Bold').text('BIHAR INSTITUTE OF HEALTH & MANAGEMENT STUDIES', 120, 40, { width: 430, align: 'center' });
    doc.fillColor('#800000').fontSize(11).font('Helvetica-BoldOblique').text('— A Unit of Ecoglow Education Foundation —', 120, doc.y + 2, { width: 430, align: 'center' });
    doc.fillColor('#475569').fontSize(9).font('Helvetica').text('Ankopur Yakubpur Maharajganj Laheriasarai Darbhanga 846001, Bihar', 120, doc.y + 4, { width: 430, align: 'center' });
    
    // Header Bottom Line
    doc.moveTo(24, 119).lineTo(571, 119).lineWidth(2).strokeColor('#1e3a8a').stroke();

    // Title
    doc.moveDown(3);
    doc.fillColor('#0891b2').fontSize(16).font('Helvetica-Bold').text('OFFICIAL FEE RECEIPT', { align: 'center', underline: true });
    doc.moveDown(1.5);
    
    // Receipt Meta Data
    // Use a shorter receipt number to prevent text wrapping and overlapping
    const shortId = student.studentId ? student.studentId.toString().slice(-4) : '000';
    const receiptNo = `REC-${shortId}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    const studentY = doc.y;

    // Left Column: Student Details
    doc.fontSize(10).font('Helvetica-Bold').fillColor('#334155');
    doc.text(`Student Name: `, 50, studentY, { continued: true }).font('Helvetica').text(student.name || 'N/A');
    doc.font('Helvetica-Bold').text(`Student ID: `, 50, studentY + 18, { continued: true }).font('Helvetica').text(student.studentId || 'N/A');
    doc.font('Helvetica-Bold').text(`Course: `, 50, studentY + 36, { continued: true }).font('Helvetica').text(student.course || 'N/A');
    doc.font('Helvetica-Bold').text(`Mobile: `, 50, studentY + 54, { continued: true }).font('Helvetica').text(student.phone || 'N/A');
    
    // Right Column: Receipt Details
    doc.font('Helvetica-Bold').text(`Receipt No: `, 380, studentY, { continued: true }).font('Helvetica').text(receiptNo);
    doc.font('Helvetica-Bold').text(`Date: `, 380, studentY + 18, { continued: true }).font('Helvetica').text(new Date().toLocaleDateString('en-IN'));
    doc.font('Helvetica-Bold').text(`Payment Status: `, 380, studentY + 36, { continued: true }).fillColor('#15803d').text('SUCCESS');
    
    // Table Setup
    doc.moveDown(4);
    const tableTop = doc.y + 20;
    
    // Table Header
    doc.rect(50, tableTop, 495, 25).fill('#1e3a8a');
    doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(10);
    doc.text('DESCRIPTION', 60, tableTop + 8);
    doc.text('AMOUNT (INR)', 400, tableTop + 8, { align: 'right', width: 135 });
    
    // Table Content
    const totalFees = student.totalFees || 0;
    const paidFees = student.paidFees || 0;
    const dueFees = totalFees - paidFees;
    
    let rowY = tableTop + 40;
    doc.fillColor('#334155').font('Helvetica');
    
    doc.text('Total Course Fee', 60, rowY);
    doc.text(`Rs. ${totalFees.toLocaleString()}`, 400, rowY, { align: 'right', width: 135 });
    rowY += 30;
    
    doc.text('Amount Paid', 60, rowY);
    doc.fillColor('#15803d').text(`Rs. ${paidFees.toLocaleString()}`, 400, rowY, { align: 'right', width: 135 });
    rowY += 30;
    
    // Line before balance
    doc.moveTo(50, rowY).lineTo(545, rowY).lineWidth(1).strokeColor('#cbd5e1').stroke();
    rowY += 15;
    
    doc.fillColor('#0f172a').font('Helvetica-Bold').fontSize(11);
    doc.text('Balance Due', 60, rowY);
    doc.fillColor('#dc2626').text(`Rs. ${Math.max(0, dueFees).toLocaleString()}`, 400, rowY, { align: 'right', width: 135 });
    
    // Table Outer Border
    doc.rect(50, tableTop, 495, (rowY - tableTop) + 30).lineWidth(1).strokeColor('#1e3a8a').stroke();

    // Signatures
    const signY = rowY + 120;
    // Signature
    const receiptSignaturePath = require('path').join(__dirname, '../../frontend/public/signature.png');
    try {
      if (require('fs').existsSync(receiptSignaturePath)) {
        doc.image(receiptSignaturePath, 410, signY - 50, { width: 100 });
      }
    } catch(err) {}

    // Stamp
    const stampPath = require('path').join(__dirname, '../../frontend/public/stamp1.png');
    try {
      if (require('fs').existsSync(stampPath)) {
        doc.save();
        doc.circle(407.5, signY - 37.5, 37.5).clip();
        doc.image(stampPath, 370, signY - 75, { width: 75 });
        doc.restore();
      }
    } catch(err) {}

    doc.moveTo(375, signY).lineTo(545, signY).lineWidth(1).strokeColor('#0f172a').stroke();
    
    doc.fillColor('#64748b').fontSize(10).font('Helvetica');
    doc.text('Authorized Signatory', 375, signY + 10, { width: 170, align: 'right' });
    
    // Footer Note
    doc.fontSize(8).fillColor('#94a3b8').text('This is a computer generated receipt and does not require a physical signature.', 50, 780, { align: 'center', width: 495 });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/students/:id/marksheets
// @desc    Upload marksheet for a specific year
router.post('/:id/marksheets', protect, isStaff, upload.single('marksheet'), async (req, res) => {
  try {
    const { year } = req.body;
    if (!['year1', 'year2', 'year3', 'year4'].includes(year)) {
      return res.status(400).json({ message: 'Invalid year specified' });
    }

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No marksheet file provided' });
    }

    // Initialize if it doesn't exist
    if (!student.marksheets) {
      student.marksheets = {};
    }

    // Set the specific year's marksheet URL
    student.marksheets[year] = `/uploads/${req.file.filename}`;
    
    await student.save();
    res.json({ message: 'Marksheet uploaded successfully', marksheets: student.marksheets });
  } catch (error) {
    console.error('Error uploading marksheet:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
