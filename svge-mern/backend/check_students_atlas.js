const mongoose = require("mongoose");
const Student = require("./models/Student");
mongoose.connect("mongodb+srv://amankr698891_db_user:Aman123456987@cluster0.zz81mok.mongodb.net/bihms-db?appName=Cluster0").then(async () => {
  const students = await Student.find({}, "name course semester status");
  console.log(students);
  process.exit();
}).catch(console.error);

