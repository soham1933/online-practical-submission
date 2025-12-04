if (!process.env.JWT_SECRET) { console.warn('Warning: JWT_SECRET not set in .env'); }
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1] || req.headers["x-token"];
  if (!token) return res.status(401).json({ success:false, message:"No token" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (err) {
    return res.status(401).json({ success:false, message:"Invalid token" });
  }
};

const requireRole = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ success:false, message:"Unauthorized" });
  if (req.user.role !== role) return res.status(403).json({ success:false, message:"Forbidden" });
  next();
};

module.exports = { auth, requireRole };