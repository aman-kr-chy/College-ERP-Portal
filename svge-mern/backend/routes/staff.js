const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');
const User = require('../models/User');
const { protect, protectDownload, isStaff, isAdmin } = require('../middleware/authMiddleware');
const { upload } = require('../utils/cloudinary');
const bcrypt = require('bcryptjs');
const PDFDocument = require('pdfkit');
const path = require('path');
const sendEmail = require('../utils/sendEmail');

// @route   POST /api/staff
// @desc    Add new staff (Admin only)
router.post('/', protect, isAdmin, upload.single('photo'), async (req, res) => {
  try {
    const { name, email, phone, department, designation, course, joiningDate, dob, bloodGroup, staffId, password, aadhaarNo } = req.body;
    
    const existingStaff = await Staff.findOne({ staffId });
    if (existingStaff) return res.status(400).json({ message: 'Staff ID already exists' });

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

    // Create User account for staff
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(finalPassword, salt);
    
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: 'staff'
    });
    const savedUser = await user.save();

    const newStaff = new Staff({
      user: savedUser._id,
      staffId,
      name,
      email,
      phone,
      department,
      designation,
      course,
      joiningDate,
      dob,
      bloodGroup,
      aadhaarNo,
      photo: req.file ? (req.file.path.startsWith('http') ? req.file.path : `/uploads/${req.file.filename}`) : ''
    });

    const savedStaff = await newStaff.save();

    // Send Welcome Email
    const emailHtml = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
        <div style="background-color: #1e3a8a; padding: 30px 20px; text-align: center;">
          <img src="${process.env.CLIENT_URL || 'http://localhost:5173'}/logo.jpg" alt="BIHMS Logo" style="width: 100px; height: 100px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 2px 4px rgba(0,0,0,0.2); object-fit: cover; background-color: #ffffff;" />
          <h1 style="color: #ffffff; margin: 15px 0 0 0; font-size: 24px; font-weight: 600; letter-spacing: 0.5px;">Welcome to BIHMS</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #1e293b; font-size: 20px; margin-top: 0;">Dear ${name},</h2>
          <p style="color: #475569; font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
            We are thrilled to welcome you to the <strong>Bihar Institute of Health & Management Studies (BIHMS)</strong>. Your expertise and dedication will be a valuable addition to our esteemed institution.
          </p>
          
          <div style="background-color: #f8fafc; border-left: 4px solid #10b981; padding: 20px; margin-bottom: 25px; border-radius: 0 8px 8px 0;">
            <p style="color: #334155; font-style: italic; margin: 0; font-size: 16px; line-height: 1.5;">
              "Coming together is a beginning, staying together is progress, and working together is success."
            </p>
          </div>
          
          <h3 style="color: #0f172a; font-size: 18px; margin-bottom: 15px;">Your Portal Credentials & Details</h3>
          <p style="color: #475569; font-size: 15px; margin-bottom: 15px;">Please use the following credentials to access the Staff ERP Portal:</p>
          
          <table style="width: 100%; border-collapse: collapse; background-color: #f1f5f9; border-radius: 8px; overflow: hidden; margin-bottom: 20px;">
            <tr>
              <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 130px; font-weight: 600;">Username</td>
              <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 700;">${staffId}</td>
            </tr>
            <tr>
              <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Password</td>
              <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 700;">${finalPassword}</td>
            </tr>
            <tr>
              <td style="padding: 12px 15px; color: #64748b; font-weight: 600;">Date of Joining</td>
              <td style="padding: 12px 15px; color: #0f172a; font-weight: 700;">${joiningDate}</td>
            </tr>
          </table>
          
          <p style="color: #ef4444; font-size: 14px; margin-bottom: 30px; padding: 10px; background-color: #fef2f2; border-radius: 6px; border: 1px solid #fecaca;">
            <strong>Security Notice:</strong> Please login and change your default password immediately upon your first access.
          </p>
          
          <div style="border-top: 1px solid #e2e8f0; padding-top: 20px;">
            <p style="color: #64748b; font-size: 15px; margin: 0;">Best Regards,</p>
            <p style="color: #0f172a; font-weight: 600; font-size: 16px; margin: 5px 0 0 0;">System Administrator</p>
            <p style="color: #64748b; font-size: 14px; margin: 2px 0 0 0;">Bihar Institute of Health & Management Studies</p>
          </div>
        </div>
      </div>
    `;

    await sendEmail({
      email: email,
      subject: 'Welcome to BIHMS Institute - Staff Portal Access',
      html: emailHtml
    });

    res.status(201).json(savedStaff);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/staff
// @desc    Get all staff
router.get('/', protect, isStaff, async (req, res) => {
  try {
    const staffList = await Staff.find().sort({ createdAt: -1 });
    res.json(staffList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/staff/:id
// @desc    Get single staff
router.get('/:id', protect, isStaff, async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (staff) res.json(staff);
    else res.status(404).json({ message: 'Staff not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/staff/:id
// @desc    Update staff (Admin only)
router.put('/:id', protect, isAdmin, upload.single('photo'), async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) return res.status(404).json({ message: 'Staff not found' });

    const updates = { ...req.body };
    if (req.file) {
      updates.photo = req.file.path.startsWith('http') ? req.file.path : `/uploads/${req.file.filename}`;
    }

    const updatedStaff = await Staff.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(updatedStaff);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/staff/:id
// @desc    Delete staff (Admin only)
router.delete('/:id', protect, isAdmin, async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) return res.status(404).json({ message: 'Staff not found' });

    await User.findByIdAndDelete(staff.user);
    await Staff.findByIdAndDelete(req.params.id);

    res.json({ message: 'Staff removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/staff/:id/idcard
// @desc    Download Staff ID Card as PDF
router.get('/:id/idcard', protectDownload, isStaff, async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) return res.status(404).json({ message: 'Staff not found' });

    const doc = new PDFDocument({ size: [260, 420], margin: 0 });
    
    res.setHeader('Content-disposition', `attachment; filename=ID_${staff.staffId}.pdf`);
    res.setHeader('Content-type', 'application/pdf');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

    doc.pipe(res);

    // Background - White base
    doc.rect(0, 0, 260, 420).fill('#ffffff');
    
    // Top Yellow Shape
    doc.rect(0, 0, 260, 110).fill('#F4C300');
    
    // Bottom Curved Shapes
    doc.path('M 0 310 Q 130 380 260 290 L 260 420 L 0 420 Z').fill('#F4C300');
    doc.path('M 0 330 Q 130 400 260 310 L 260 420 L 0 420 Z').fill('#10224A');

    // Header Logo & College Name
    const logoPath = path.join(__dirname, '../../frontend/public/logo.jpg');
    try {
      if (require('fs').existsSync(logoPath)) {
        doc.save();
        doc.circle(32.5, 32.5, 17.5).clip(); 
        doc.image(logoPath, 15, 15, { width: 35 }); 
        doc.restore();
      }
    } catch(e) {}

    doc.fillColor('#10224A').fontSize(9).font('Helvetica-Bold').text('BIHAR INSTITUTE OF HEALTH', 55, 18);
    doc.text('& MANAGEMENT STUDIES', 55, 29);
    doc.fontSize(6).font('Helvetica-BoldOblique').text('— A Unit of Ecoglow Education Foundation —', 55, 41);

    // Profile Photo with White Rounded Border
    doc.roundedRect(70, 70, 120, 120, 20).fill('#FFFFFF');
    
    if (staff.photo) {
      try {
        let imageToDraw;
        if (staff.photo.startsWith('http')) {
           imageToDraw = await new Promise((resolve, reject) => {
             const protocol = staff.photo.startsWith('https') ? require('https') : require('http');
             protocol.get(staff.photo, (response) => {
                if (response.statusCode === 200) {
                   const chunks = [];
                   response.on('data', chunk => chunks.push(chunk));
                   response.on('end', () => resolve(Buffer.concat(chunks)));
                } else {
                   reject(new Error('Failed to fetch'));
                }
             }).on('error', reject);
           });
        } else {
           const fs = require('fs');
           const localPath = path.join(__dirname, '..', staff.photo);
           imageToDraw = fs.readFileSync(localPath);
        }

        if (imageToDraw) {
           doc.save();
           doc.roundedRect(75, 75, 110, 110, 15).clip();
           doc.image(imageToDraw, 75, 75, { width: 110, height: 110 });
           doc.restore();
        }
      } catch (e) {
        doc.fillColor('#94a3b8').fontSize(10).text('Photo Not', 75, 120, { width: 110, align: 'center' });
        doc.text('Available', 75, 135, { width: 110, align: 'center' });
      }
    } else {
        doc.fillColor('#94a3b8').fontSize(10).text('No Photo', 75, 125, { width: 110, align: 'center' });
    }

    // Staff Details Text
    const textX = 35;
    const startYText = 210;
    const lineSpacingText = 20;

    doc.fillColor('#1e293b').fontSize(11).font('Helvetica');
    doc.text('Id No', textX, startYText);
    doc.text(':', textX + 65, startYText);
    doc.font('Helvetica-Bold').text(staff.staffId || 'N/A', textX + 75, startYText);

    doc.font('Helvetica').text('Designation', textX, startYText + lineSpacingText);
    doc.text(':', textX + 65, startYText + lineSpacingText);
    doc.font('Helvetica-Bold').text(staff.designation || 'N/A', textX + 75, startYText + lineSpacingText);

    doc.font('Helvetica').text('Phone', textX, startYText + lineSpacingText * 2);
    doc.text(':', textX + 65, startYText + lineSpacingText * 2);
    doc.font('Helvetica-Bold').text(staff.phone || 'N/A', textX + 75, startYText + lineSpacingText * 2);

    doc.font('Helvetica').text('Blood', textX, startYText + lineSpacingText * 3);
    doc.text(':', textX + 65, startYText + lineSpacingText * 3);
    doc.font('Helvetica-Bold').text(staff.bloodGroup || 'N/A', textX + 75, startYText + lineSpacingText * 3);

    // Footer Contact Info
    doc.fillColor('#FFFFFF').fontSize(11).font('Helvetica-Bold').text('CONTACT:', 20, 345);
    doc.fontSize(9).font('Helvetica').text('Office: Ankopur Yakubpur Maharajganj,', 20, 360);
    doc.text('laheriasarai Darbhanga 846001', 20, 372);
    doc.text('Ph: 7531960128', 20, 384);
    doc.font('Helvetica-Bold').fontSize(10).text('bihms.in', 0, 395, { align: 'center', width: 260, link: 'https://bihms.in/' });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
