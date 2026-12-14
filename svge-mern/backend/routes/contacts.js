const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { protect, isStaff } = require('../middleware/authMiddleware');
const nodemailer = require('nodemailer');
const path = require('path');

// @route   POST /api/contacts
// @desc    Submit contact inquiry
router.post('/', async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    const savedContact = await newContact.save();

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
        to: process.env.SMTP_USER, // Send email to the admin's own email address
        subject: `New Contact Inquiry: ${savedContact.subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <div style="background-color: #0891b2; padding: 20px; text-align: center;">
              <img src="${process.env.CLIENT_URL || 'https://bihms.in'}/logo.jpg" alt="BIHMS Logo" style="width: 80px; height: 80px; border-radius: 50%; border: 3px solid white; object-fit: cover; display: inline-block; margin-bottom: 10px;" />
              <h2 style="color: white; margin: 0;">New Contact Inquiry</h2>
            </div>
            <div style="padding: 30px; background-color: #ffffff;">
              <p style="color: #64748b; font-size: 16px;">You have received a new message from the website contact form.</p>
              
              <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600; width: 120px;">Name</td>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 500;">${savedContact.name}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Email</td>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 500;"><a href="mailto:${savedContact.email}" style="color: #0891b2; text-decoration: none;">${savedContact.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Phone</td>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 500;">${savedContact.phone}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Subject</td>
                  <td style="padding: 12px 15px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 500;">${savedContact.subject}</td>
                </tr>
              </table>
              <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-radius: 6px; border: 1px solid #e2e8f0;">
                <h3 style="margin-top: 0; color: #0f172a; font-size: 16px;">Message</h3>
                <p style="color: #334155; line-height: 1.6; margin-bottom: 0;">${savedContact.message.replace(/\\n/g, '<br>')}</p>
              </div>
            </div>
          </div>
        `
      };

      try {
        await transporter.sendMail(mailOptions);
      } catch (emailError) {
        console.error('Error sending email:', emailError);
        // Do not crash the response if email fails, just log it
      }
    }

    res.status(201).json(savedContact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/contacts
// @desc    Get all contacts
router.get('/', protect, isStaff, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PATCH /api/contacts/:id/read
// @desc    Toggle read status
router.patch('/:id/read', protect, isStaff, async (req, res) => {
  try {
    const { isRead } = req.body;
    const contact = await Contact.findById(req.params.id);
    
    if (contact) {
      contact.isRead = isRead;
      const updatedContact = await contact.save();
      res.json(updatedContact);
    } else {
      res.status(404).json({ message: 'Contact not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/contacts/:id
// @desc    Delete contact inquiry
router.delete('/:id', protect, isStaff, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (contact) {
      res.json({ message: 'Contact removed' });
    } else {
      res.status(404).json({ message: 'Contact not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
