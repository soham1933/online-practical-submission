const mongoose = require("mongoose");
const submissionSchema = new mongoose.Schema({
  studentId: { type: mongoose.Types.ObjectId, ref: "User" },
  studentEmail: String,
  studentName: String,
  assignmentId: { type: mongoose.Types.ObjectId, ref: "Assignment" },
  files: [{ path: String, originalName: String, mimeType: String }],
  status: { type: String, enum: ["submitted","checked","pending"], default: "submitted" },
}, { timestamps:true });
module.exports = mongoose.model("Submission", submissionSchema);
