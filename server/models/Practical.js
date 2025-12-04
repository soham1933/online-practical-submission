const mongoose = require("mongoose");
const practicalSchema = new mongoose.Schema({
  title: String,
  description: String,
  createdBy: { type: mongoose.Types.ObjectId, ref: "User" }
}, { timestamps:true });
module.exports = mongoose.model("Practical", practicalSchema);