const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");

exports.create = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body || {};
    if (!title) return res.status(400).json({ success:false, message:"title required" });

    const a = await Assignment.create({ title, description, dueDate, createdBy: req.user?._id });

    const io = req.app.get('io');
    if (io) io.emit('assignment:created', a);

    res.json({ success:true, assignment: a });
  } catch(err){ res.status(500).json({ success:false, message:err.message }); }
};

exports.list = async (req, res) => {
  const list = await Assignment.find().sort({ createdAt:-1 });
  res.json({ success:true, assignments: list });
};

exports.get = async (req, res) => {
  const a = await Assignment.findById(req.params.id);
  if (!a) return res.status(404).json({ success:false, message:"not found" });
  res.json({ success:true, assignment: a });
};

exports.listSubmissions = async (req,res) => {
  const subs = await Submission.find({ assignmentId: req.params.id }).sort({ createdAt:-1 });
  res.json({ success:true, submissions: subs });
};
