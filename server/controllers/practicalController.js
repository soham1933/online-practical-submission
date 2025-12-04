const Practical = require("../models/Practical");
exports.create = async (req,res) => {
  const { title, description } = req.body;
  try {
    const p = await Practical.create({ title, description, createdBy: req.user?._id });
    res.json({ success:true, practical: p });
  } catch(err){ res.status(500).json({ success:false, message:err.message }); }
};
exports.list = async (req,res) => {
  const list = await Practical.find().sort({ createdAt:-1 });
  res.json({ success:true, practicals: list });
};