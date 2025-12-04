const mongoose = require("mongoose");
const assignmentSchema = new mongoose.Schema({
  title: String,
  description: String,
  createdBy: { type: mongoose.Types.ObjectId, ref: "User" },
  dueDate: Date,
}, { timestamps: true });
module.exports = mongoose.model("Assignment", assignmentSchema);
