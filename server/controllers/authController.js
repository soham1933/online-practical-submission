// server/controllers/authController.js
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const genToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};
    if (!email || !password) return res.status(400).json({ success: false, message: "email and password required" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ success: false, message: "User exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role });
    const token = genToken(user);
    res.json({ success: true, token, user: { _id: user._id, email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    console.error("register error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ success: false, message: "email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });

    if (!user.password) {
      console.error(`login error: user ${email} has no password stored (user doc: ${JSON.stringify(user)})`);
      return res.status(500).json({ success: false, message: "Account has no password set — please reset password" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = genToken(user);
    res.json({ success: true, token, user: { _id: user._id, email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    console.error("login error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ success: false, message: "email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });

    if (!user.password) {
      console.error(`adminLogin error: admin ${email} has no password stored (user doc: ${JSON.stringify(user)})`);
      return res.status(500).json({ success: false, message: "Admin account has no password set — please reset password" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok || user.role !== "admin") return res.status(403).json({ success: false, message: "Not authorized" });

    const token = genToken(user);
    res.json({ success: true, token });
  } catch (err) {
    console.error("adminLogin error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
