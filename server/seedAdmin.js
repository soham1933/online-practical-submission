require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const connect = require("./config/db");

(async () => {
  await connect();
  const pw = process.env.ADMIN_DEFAULT_PASSWORD || "admin123";
  const email = process.env.ADMIN_DEFAULT_EMAIL || "admin@example.com";
  const exists = await User.findOne({ email });
  if (exists) { console.log("Admin exists"); process.exit(0); }
  const hashed = await bcrypt.hash(pw, 10);
  const u = await User.create({ name: "Admin", email, password: hashed, role: "admin" });
  console.log("Admin created:", u.email);
  process.exit(0);
})();
