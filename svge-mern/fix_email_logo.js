const fs = require("fs");
const path = "./backend/routes/applications.js";
let content = fs.readFileSync(path, "utf8");

const oldLogoLine = `<img src="\${process.env.CLIENT_URL || 'https://bihms-bihar.vercel.app'}/logo.jpg" alt="BIHMS Logo"`;
const newLogoLine = `<img src="https://raw.githubusercontent.com/aman-kr-chy/BIHMS-BIHAR/main/frontend/public/logo.jpg" alt="BIHMS Logo"`;

content = content.replace(oldLogoLine, newLogoLine);
fs.writeFileSync(path, content);
console.log("Email logo updated!");

