const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected for seeding");

        // We only delete users with role 'admin' to preserve other users
        await User.deleteMany({ role: "admin" });
        console.log("Existing admins deleted");

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("Bihms@5215", salt);

        const admin = new User({
            name: "BIHMS Admin",
            email: "Bihms5215",
            password: hashedPassword,
            role: "admin",
            status: "active",
        });

        await admin.save();
        console.log("Admin seeded: Bihms5215 / Bihms@5215");

        mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedAdmin();
