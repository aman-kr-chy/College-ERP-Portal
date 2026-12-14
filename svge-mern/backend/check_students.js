const mongoose = require("mongoose");
const Student = require("./models/Student");
mongoose.connect("mongodb://127.0.0.1:27017/svge-mern?directConnection=true").then(async () => {
  const students = await Student.find({}, "name course semester status");
  console.log(students);
  process.exit();
}).catch(console.error);

