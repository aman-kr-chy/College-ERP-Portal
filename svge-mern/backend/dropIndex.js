const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(async () => {
  console.log('Connected to DB');
  try {
    await mongoose.connection.collection('users').dropIndex('email_1');
    console.log('Successfully dropped email_1 index from users collection');
  } catch (err) {
    console.log('Index drop error (it might not exist anymore):', err.message);
  }
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
