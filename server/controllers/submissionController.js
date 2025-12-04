// server/controllers/submissionController.js
const Submission = require("../models/Submission");

exports.create = async (req, res) => {
  try {
    const files = req.files || (req.file ? [req.file] : []);
    if (!files || files.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });

    const fileObjs = files.map((f) => ({
      path: `uploads/${f.filename}`,
      originalName: f.originalname,
      mimeType: f.mimetype,
    }));

    const doc = await Submission.create({
      studentId: req.body.studentId,
      studentEmail: req.body.studentEmail,
      studentName: req.body.studentName,
      assignmentId: req.body.assignmentId,
      files: fileObjs,
      status: "submitted",
    });

    // Realtime event
    const io = req.app.get("io");
    if (io) io.emit("submission:created", doc);

    res.json({ success: true, submission: doc });
  } catch (err) {
    console.error("Submission Create Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ createdAt: -1 });
    res.json({ success: true, submissions });
  } catch (err) {
    console.error("List Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const sub = await Submission.findById(req.params.id);
    if (!sub)
      return res
        .status(404)
        .json({ success: false, message: "Submission not found" });

    res.json({ success: true, submission: sub });
  } catch (err) {
    console.error("Get One Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const updated = await Submission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated)
      return res
        .status(404)
        .json({ success: false, message: "Submission not found" });

    const io = req.app.get("io");
    if (io) io.emit("submission:updated", updated);

    res.json({ success: true, submission: updated });
  } catch (err) {
    console.error("Update Status Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
