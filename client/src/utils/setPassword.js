// server/utils/setPassword.js
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../../../server/models/User");
const bcrypt = require("bcryptjs");

const MONGO = process.env.MONGO_URI || "mongodb://localhost:27017/practicaldb";

(async () => {
  try {
    await mongoose.connect(MONGO);
    const email = process.argv[2];
    const newPassword = process.argv[3];
    if (!email || !newPassword) {
      console.log("Usage: node setPassword.js user@example.com newPassword123");
      process.exit(1);
    }
    const hashed = await bcrypt.hash(newPassword, 10);
    const u = await User.findOneAndUpdate({ email }, { password: hashed }, { new: true });
    if (!u) {
      console.log("User not found");
    } else {
      console.log("Password updated for", u.email);
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
