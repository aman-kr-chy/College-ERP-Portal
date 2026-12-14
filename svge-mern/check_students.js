const mongoose = require("mongoose");
const Student = require("./backend/models/Student");
mongoose.connect("mongodb://127.0.0.1:27017/svge-mern?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+1.8.0").then(async () => {
  const students = await Student.find({}, "name course semester status");
  console.log(students);
  process.exit();
}).catch(console.error);

