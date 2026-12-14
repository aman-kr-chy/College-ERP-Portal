const mongoose = require("mongoose");
const Application = require("./models/Application");
mongoose.connect("mongodb://127.0.0.1:27017/svge-mern?directConnection=true").then(async () => {
  const apps = await Application.find({}, "name course status");
  console.log(apps);
  process.exit();
}).catch(console.error);

