const fs = require("fs");
const path = "./backend/routes/students.js";
let content = fs.readFileSync(path, "utf8");

const oldCode = `    // COURSE
    doc.fillColor('\#1e3a8a').text('COURSE', labelX, startY + lineSpacing * 3);
    doc.text(':', colonX, startY + lineSpacing * 3);
    doc.fillColor('\#dc2626').font('Helvetica-Oblique').text(\`(\${student.course || 'N/A'})\`, valueX, startY + lineSpacing * 3, { width: maxValWidth });

    // MOBILE
    let mobileY = startY + lineSpacing * 4;`;

const newCode = `    // DOB
    const dobString = student.dob ? new Date(student.dob).toLocaleDateString('en-GB') : 'N/A';
    doc.fillColor('#1e3a8a').text('D.O.B.', labelX, startY + lineSpacing * 3);
    doc.text(':', colonX, startY + lineSpacing * 3);
    doc.fillColor('#dc2626').text(dobString, valueX, startY + lineSpacing * 3, { width: maxValWidth });

    // COURSE
    doc.fillColor('#1e3a8a').text('COURSE', labelX, startY + lineSpacing * 4);
    doc.text(':', colonX, startY + lineSpacing * 4);
    doc.fillColor('#dc2626').font('Helvetica-Oblique').text(\`(\${student.course || 'N/A'})\`, valueX, startY + lineSpacing * 4, { width: maxValWidth });

    // MOBILE
    let mobileY = startY + lineSpacing * 5;`;

content = content.replace(oldCode, newCode);
fs.writeFileSync(path, content);
console.log("ID Card updated!");

