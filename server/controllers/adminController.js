const User = require("../models/User");
const Submission = require("../models/Submission");

exports.getUsers = async (req,res) => {
  const users = await User.find().select("-password");
  res.json({ success:true, users });
};

exports.getSubmissions = async (req,res) => {
  const subs = await Submission.find().sort({ createdAt:-1 });
  res.json({ success:true, submissions: subs });
};