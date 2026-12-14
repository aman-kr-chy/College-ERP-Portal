const fs = require("fs");
const path = "./frontend/src/index.css";
let content = fs.readFileSync(path, "utf8");
content = content.replace(".status-approved { background-color: #bbf7d0; color: #166534; }", ".status-approved { background-color: #bbf7d0; color: #166534; }\n.status-successfully { background-color: #bbf7d0; color: #166534; }");
fs.writeFileSync(path, content);
console.log("CSS updated!");

