const fs = require("fs");
const path = "./backend/routes/applications.js";
let content = fs.readFileSync(path, "utf8");
content = content.replace(
  "{ label: 'Date of Birth', value: application.dob ? new Date(application.dob).toLocaleDateString() : 'N/A' },",
  "{ label: 'Date of Birth', value: application.dob ? new Date(application.dob).toLocaleDateString('en-GB') : 'N/A' },"
);
fs.writeFileSync(path, content);
console.log("PDF DOB format updated!");

