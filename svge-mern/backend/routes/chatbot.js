const express = require('express');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const lowerMsg = message.toLowerCase();
    let reply = "Our admission office can help with that. Please leave your contact details (Name, Phone Number, Course, and City) and we will get back to you.";

    // Basic rule-based responses
    if (lowerMsg.includes('college name') || lowerMsg.includes('name of college') || lowerMsg.includes('about college') || lowerMsg.includes('about bihms')) {
      reply = "Our college is the Bihar Institute of Health & Management Studies (BIHMS), Darbhanga's premier education institute. We have helped 2000+ students secure admissions in top colleges.";
    } else if (lowerMsg.includes('about') || lowerMsg.includes('history')) {
      reply = "BIHMS is Darbhanga's premier education institute. We've helped over 2000 students from Madhubani, Samastipur, Sitamarhi and across Bihar secure admissions in top colleges.";
    } else if (lowerMsg.includes('drcc')) {
      reply = "We help with DRCC processes. It is a government-authorized centre where students verify their documents and complete registration to be eligible for admission counselling.";
    } else if (lowerMsg.includes('approval') || lowerMsg.includes('recognition') || lowerMsg.includes('aicte') || lowerMsg.includes('affiliated')) {
      reply = "Our institution is proudly approved and recognized by major educational bodies including AICTE.";
    } else if (lowerMsg.includes('verification') || lowerMsg.includes('marksheet')) {
      reply = "We offer online Student Verification and Marksheet Verification. You can access these portals directly from the Student Zone section on our website.";
    } else if (lowerMsg.includes('facility') || lowerMsg.includes('facilities') || lowerMsg.includes('infrastructure')) {
      reply = "Our campus is equipped with state-of-the-art facilities including smart classrooms, well-equipped laboratories, a comprehensive library, hostels, and transport facilities.";
    } else if (lowerMsg.includes('director') || lowerMsg.includes('principal') || lowerMsg.includes('head')) {
      reply = "The Director of our institute is Mr. Sonu Kumar Mandal.";
    } else if (lowerMsg.includes('address') || lowerMsg.includes('location') || lowerMsg.includes('where')) {
      reply = "We are located at Ankopur Yakubpur Maharajganj, Laheriasarai, Darbhanga, Bihar 846001.";
    } else if (lowerMsg.includes('contact') || lowerMsg.includes('phone') || lowerMsg.includes('number') || lowerMsg.includes('call')) {
      reply = "You can call us directly at +91 7531960128 or +91 9341960128.";
    } else if (lowerMsg.includes('email') || lowerMsg.includes('mail id')) {
      reply = "You can email us at bihmsdarbhanga@gmail.com.";
    } else if (lowerMsg.includes('how many course') || lowerMsg.includes('list of course') || lowerMsg.includes('which course') || lowerMsg.includes('all course')) {
      reply = "We offer a wide range of courses including: ANM, Advance Diploma, Agriculture, B.Pharma, B.Sc, B.Sc.Nursing, B.Tech, BA, BBA, BCA, BMLT, BMRT, BOTT, BPT, BRIT, D.Pharma, DMLT, DOTA, and DPT.";
    } else if (lowerMsg.includes('course') || lowerMsg.includes('program') || lowerMsg.includes('study')) {
      reply = "We offer many courses like B.Sc.Nursing, B.Pharma, B.Tech, BCA, BBA, Paramedical courses (BMLT, DMLT), and more. Please ask for the full list or let us know what you are interested in!";
    } else if (lowerMsg.includes('fee') || lowerMsg.includes('cost') || lowerMsg.includes('price')) {
      reply = "Our fee structure is very affordable and varies by course. For exact fee details, please provide your contact information so our counselor can assist you.";
    } else if (lowerMsg.includes('eligibility') || lowerMsg.includes('qualification')) {
      reply = "To take admission, you must have scored a minimum of 60% in your 10th class and 60% in your 12th class. Contact us if you meet these criteria!";
    } else if (lowerMsg.includes('time') || lowerMsg.includes('timing') || lowerMsg.includes('hours') || lowerMsg.includes('open')) {
      reply = "Our college office is open from Monday to Saturday, 9:00 AM to 5:00 PM.";
    } else if (lowerMsg.includes('admission') || lowerMsg.includes('apply') || lowerMsg.includes('enroll') || lowerMsg.includes('join')) {
      reply = "We would love to have you at BIHMS! To start the admission process, please reply with your Name, Phone Number, Email, Course of interest, and your City.";
    } else if (lowerMsg.includes('scholarship')) {
      reply = "Yes, we offer merit-based scholarships for deserving students. Please leave your contact details for more information.";
    } else if (lowerMsg.includes('hostel') || lowerMsg.includes('accommodation') || lowerMsg.includes('room')) {
      reply = "We provide separate, secure hostel facilities for boys and girls with all basic amenities and healthy food.";
    } else if (lowerMsg.includes('transport') || lowerMsg.includes('bus')) {
      reply = "Yes, we provide bus transport facilities covering all major routes in and around Darbhanga for the convenience of our students.";
    } else if (lowerMsg.includes('placement') || lowerMsg.includes('job')) {
      reply = "We have a dedicated placement cell that provides 100% placement assistance and organizes campus recruitment drives with top companies.";
    } else if (lowerMsg.includes('thank') || lowerMsg.includes('thx')) {
      reply = "You're very welcome! Let me know if you need anything else.";
    } else if (lowerMsg.includes('bye') || lowerMsg.includes('goodbye')) {
      reply = "Goodbye! Have a great day ahead, and we hope to see you at BIHMS!";
    } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi ') || lowerMsg.includes('hey')) {
      reply = "Hello! Welcome to Bihar Institute of Health & Management Studies (BIHMS). How can I help you today? You can ask me about our courses, admissions, address, or contact details.";
    }

    // Simulate a slight typing delay for realism
    setTimeout(() => {
      res.json({ reply });
    }, 800);

  } catch (error) {
    console.error("Chatbot Error:", error);
    res.status(500).json({ error: 'Failed to process chat message' });
  }
});

module.exports = router;
