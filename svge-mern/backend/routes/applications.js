const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect, isStaff, JWT_SECRET } = require('../middleware/authMiddleware');

/**
 * The download link is opened as a plain browser navigation, so it cannot carry
 * an Authorization header. Two things may pass:
 *   1. a staff/admin session token (header or ?token=)
 *   2. the scoped application-download token issued when the form was submitted,
 *      which is valid for that one application id only
 */
const allowApplicationDownload = async (req, res, next) => {
  const header = req.headers.authorization;
  const raw = header && header.startsWith('Bearer ')
    ? header.split(' ')[1]
    : (typeof req.query.token === 'string' ? req.query.token : null);

  if (!raw) return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = jwt.verify(raw, JWT_SECRET);

    if (decoded.purpose === 'application-download') {
      if (decoded.appId !== req.params.id) {
        return res.status(403).json({ message: 'Token does not match this application' });
      }
      return next();
    }

    const user = await User.findById(decoded.id).select('role status');
    if (user && user.status === 'active' && ['admin', 'staff'].includes(user.role)) {
      req.user = user;
      return next();
    }
    return res.status(403).json({ message: 'Not authorized' });
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};
const nodemailer = require('nodemailer');
const { uploadAny } = require('../utils/cloudinary');
const PDFDocument = require('pdfkit');

// @route   POST /api/applications
// @desc    Submit admission application
router.post('/', uploadAny.fields([
  { name: 'marksheet10th', maxCount: 1 },
  { name: 'marksheet12th', maxCount: 1 },
  { name: 'graduationMarksheet', maxCount: 1 },
  { name: 'aadharCard', maxCount: 1 },
  { name: 'photo', maxCount: 1 },
  { name: 'signature', maxCount: 1 }
]), async (req, res) => {
  try {
    const appData = { ...req.body };
    
    // Remove empty fields to avoid Mongoose validation/cast errors for optional fields
    Object.keys(appData).forEach(key => {
      if (appData[key] === '' || appData[key] === 'null' || appData[key] === 'undefined') {
        delete appData[key];
      }
    });
    // Process files if any
    if (req.files) {
      if (req.files.marksheet10th) appData.marksheet10th = req.files.marksheet10th[0].path;
      if (req.files.marksheet12th) appData.marksheet12th = req.files.marksheet12th[0].path;
      if (req.files.graduationMarksheet) appData.graduationMarksheet = req.files.graduationMarksheet[0].path;
      if (req.files.aadharCard) appData.aadharCard = req.files.aadharCard[0].path;
      if (req.files.photo) appData.photo = req.files.photo[0].path;
      if (req.files.signature) appData.signature = req.files.signature[0].path;
    }

    const newApplication = new Application(appData);
    const savedApplication = await newApplication.save();

    // Send email using Nodemailer
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });

      const mailOptions = {
        from: process.env.SMTP_USER,
        to: process.env.SMTP_USER,
        subject: `New Admission Form: ${savedApplication.name} (${savedApplication.course})`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <div style="background-color: #0891b2; padding: 20px; text-align: center;">
              <img src="https://raw.githubusercontent.com/aman-kr-chy/BIHMS-BIHAR/main/frontend/public/logo.jpg" alt="BIHMS Logo" style="width: 80px; height: 80px; border-radius: 50%; border: 3px solid white; object-fit: cover; display: inline-block; margin-bottom: 10px;" />
              <h2 style="color: white; margin: 0;">New Admission Application</h2>
            </div>
            <div style="padding: 30px; background-color: #ffffff;">
              <p style="color: #64748b; font-size: 16px;">You have received a new admission application form.</p>
              
              <h3 style="color: #0f172a; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Personal Details</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; width: 140px;">Name</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Phone</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.phone}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Email</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;"><a href="mailto:${savedApplication.email}" style="color: #0891b2; text-decoration: none;">${savedApplication.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Gender</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.gender || 'N/A'}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Date of Birth</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.dob ? new Date(savedApplication.dob).toLocaleDateString() : 'N/A'}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Blood Group</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.bloodGroup || 'N/A'}</td>
                </tr>
              </table>

              <h3 style="color: #0f172a; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Academic & Address</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; width: 140px;">Course</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.course}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Qualification</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.qualification}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Address</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.address}, ${savedApplication.city}, ${savedApplication.state}</td>
                </tr>
              </table>

              <h3 style="color: #0f172a; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Parent Details</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; width: 140px;">Parent Name</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.parentName || 'N/A'}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Parent Phone</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.parentMobile || 'N/A'}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Parent Email</td>
                  <td style="padding: 10px; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 500;">${savedApplication.parentEmail || 'N/A'}</td>
                </tr>
              </table>

              <div style="margin-top: 25px; padding: 15px; background-color: #f8fafc; border-radius: 6px; border: 1px solid #e2e8f0;">
                <h3 style="margin-top: 0; color: #0f172a; font-size: 16px;">Additional Message</h3>
                <p style="color: #334155; line-height: 1.6; margin-bottom: 0;">${(savedApplication.message || 'No message provided.').replace(/\\n/g, '<br>')}</p>
              </div>

              <h3 style="color: #0f172a; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Uploaded Documents</h3>
              <ul style="color: #334155; line-height: 1.6; padding-left: 20px;">
                ${savedApplication.marksheet10th ? `<li><a href="${savedApplication.marksheet10th}" target="_blank" style="color: #0891b2; text-decoration: none;">10th Marksheet</a></li>` : ''}
                ${savedApplication.marksheet12th ? `<li><a href="${savedApplication.marksheet12th}" target="_blank" style="color: #0891b2; text-decoration: none;">12th Marksheet</a></li>` : ''}
                ${savedApplication.graduationMarksheet ? `<li><a href="${savedApplication.graduationMarksheet}" target="_blank" style="color: #0891b2; text-decoration: none;">Graduation Marksheet</a></li>` : ''}
                ${savedApplication.aadharCard ? `<li><a href="${savedApplication.aadharCard}" target="_blank" style="color: #0891b2; text-decoration: none;">Aadhar Card</a></li>` : ''}
                ${savedApplication.photo ? `<li><a href="${savedApplication.photo}" target="_blank" style="color: #0891b2; text-decoration: none;">Passport Photo</a></li>` : ''}
                ${savedApplication.signature ? `<li><a href="${savedApplication.signature}" target="_blank" style="color: #0891b2; text-decoration: none;">Student Signature</a></li>` : ''}
              </ul>
            </div>
          </div>
        `
      };

      try {
        await transporter.sendMail(mailOptions);
        console.log('Admission email sent successfully!');
      } catch (emailError) {
        console.error('Error sending email:', emailError);
      }
    }

    // Scoped, short-lived token so the applicant (who has no account) can
    // download their own form — and only their own.
    const downloadToken = jwt.sign(
      { appId: savedApplication._id.toString(), purpose: 'application-download' },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(201).json({ ...savedApplication.toObject(), downloadToken });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/applications
// @desc    Get all applications
router.get('/', protect, isStaff, async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/applications/:id
// @desc    Delete application
router.delete('/:id', protect, isStaff, async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: 'Application deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/applications/:id/status
// @desc    Update application status
router.put('/:id/status', protect, isStaff, async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found' });
    
    application.status = status;
    const updatedApplication = await application.save();
    res.json(updatedApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/applications/:id/download
// @desc    Download application as PDF
router.get('/:id/download', allowApplicationDownload, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found' });

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Application_Form_${application.name.replace(/\s+/g, '_')}.pdf"`);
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
    doc.fillColor('#800000').fontSize(11).font('Helvetica-BoldOblique').text('- A Unit of Ecoglow Education Foundation -', 120, doc.y + 2, { width: 430, align: 'center' });
    doc.fillColor('#475569').fontSize(9).font('Helvetica').text('Ankopur Yakubpur Maharajganj Laheriasarai Darbhanga 846001, Bihar', 120, doc.y + 4, { width: 430, align: 'center' });
    
    // Header Bottom Line
    doc.moveTo(24, 119).lineTo(571, 119).lineWidth(2).strokeColor('#1e3a8a').stroke();

    // Title
    doc.moveDown(3);
    doc.fillColor('#0891b2').fontSize(16).font('Helvetica-Bold').text('ADMISSION APPLICATION FORM', { align: 'center', underline: true });
    doc.moveDown(1.5);

    let y = doc.y;

    // Student Photo (Top Right, next to Applicant Details)
    const photoX = 455;
    const photoY = y;
    try {
      let photoSrc = null;
      let sigSrc = null;
      
      if (application.photo) {
        if (application.photo.startsWith('http://') || application.photo.startsWith('https://')) {
          const fetchResponse = await fetch(application.photo);
          if (fetchResponse.ok) {
            const arrayBuffer = await fetchResponse.arrayBuffer();
            photoSrc = Buffer.from(arrayBuffer);
          }
        } else if (require('fs').existsSync(application.photo)) {
          photoSrc = application.photo;
        }
      }
      
      if (application.signature) {
        if (application.signature.startsWith('http://') || application.signature.startsWith('https://')) {
          const fetchResponse = await fetch(application.signature);
          if (fetchResponse.ok) {
            const arrayBuffer = await fetchResponse.arrayBuffer();
            sigSrc = Buffer.from(arrayBuffer);
          }
        } else if (require('fs').existsSync(application.signature)) {
          sigSrc = application.signature;
        }
      }

      if (photoSrc) {
        doc.rect(photoX - 1, photoY - 1, 92, 112).lineWidth(1).stroke('#1e3a8a');
        doc.image(photoSrc, photoX, photoY, { width: 90, height: 110 });
      } else {
        doc.rect(photoX, photoY, 90, 110).lineWidth(1).stroke('#94a3b8');
        doc.fillColor('#94a3b8').fontSize(9).text('Affix Photo', photoX, photoY + 50, { width: 90, align: 'center' });
      }
    } catch(e) { console.error('Photo print error:', e); }

    const drawSection = (title, data, boxWidth = 515, valWidth = 350) => {
      if(y > 700) { doc.addPage(); y = 50; }
      
      // Section Box
      doc.rect(40, y, boxWidth, 25).fill('#f1f5f9');
      doc.fillColor('#1e3a8a').fontSize(12).font('Helvetica-Bold').text(title, 45, y + 7);
      
      y += 35;
      
      doc.fontSize(11);
      data.forEach(item => {
        if(y > 750) { doc.addPage(); y = 50; }
        
        const labelStr = `${item.label}:`;
        const valueStr = String(item.value);
        
        // Calculate dynamic height to prevent overlap
        const height = Math.max(
          doc.heightOfString(labelStr, { width: 140, font: 'Helvetica-Bold' }),
          doc.heightOfString(valueStr, { width: valWidth, font: 'Helvetica' })
        );

        doc.font('Helvetica-Bold').fillColor('#475569').text(labelStr, 45, y, { width: 140 });
        doc.font('Helvetica').fillColor('#0f172a').text(valueStr, 185, y, { width: valWidth });
        
        y += height + 8;
      });
      y += 10;
    };

    drawSection('Applicant Details', [
      { label: 'Full Name', value: application.name },
      { label: 'Phone Number', value: application.phone },
      { label: 'Email Address', value: application.email },
      { label: 'Gender', value: application.gender || 'N/A' },
      { label: 'Date of Birth', value: application.dob ? new Date(application.dob).toLocaleDateString('en-GB') : 'N/A' },
      { label: 'Blood Group', value: application.bloodGroup || 'N/A' },
      { label: 'Hobby', value: application.hobby || 'N/A' }
    ], 400, 250);

    drawSection('Course & Qualification', [
      { label: 'Course Interested', value: application.course },
      { label: 'Highest Qual.', value: application.qualification }
    ]);

    drawSection('Address Details', [
      { label: 'Full Address', value: application.address },
      { label: 'City', value: application.city },
      { label: 'State', value: application.state }
    ]);

    drawSection('Parent/Guardian Details', [
      { label: 'Parent Name', value: application.parentName || 'N/A' },
      { label: 'Parent Mobile', value: application.parentMobile || 'N/A' },
      { label: 'Parent Email', value: application.parentEmail || 'N/A' }
    ]);

    doc.moveTo(40, y + 10).lineTo(555, y + 10).lineWidth(1).strokeColor('#94a3b8').stroke();
    y += 20;
    
    doc.fillColor('#64748b').fontSize(9).font('Helvetica-Oblique').text(`Application officially submitted on ${new Date(application.createdAt).toLocaleDateString()}`, 40, y, { align: 'center' });

    // Director and Student Signature Block (Bottom)
    if (doc.y > 720) { doc.addPage(); }
    
    const sigY = doc.y + 60;
    
    // Student Signature (Bottom Left)
    try {
      if (sigSrc) {
        doc.image(sigSrc, 40, sigY - 40, { width: 100, height: 40 });
      }
    } catch(e) { console.error('Signature print error:', e); }
    doc.moveTo(40, sigY).lineTo(190, sigY).lineWidth(1).strokeColor('#000000').stroke();
    doc.fillColor('#000000').fontSize(11).font('Helvetica-Bold').text('Student Signature', 40, sigY + 5, { width: 150, align: 'center' });

    // Director Signature (Bottom Right)
    doc.moveTo(400, sigY).lineTo(550, sigY).lineWidth(1).strokeColor('#000000').stroke();
    doc.fillColor('#000000').fontSize(11).font('Helvetica-Bold').text('Director Signature', 400, sigY + 5, { width: 150, align: 'center' });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
