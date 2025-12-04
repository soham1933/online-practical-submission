const mongoose = require("mongoose");
const url = process.env.MONGO_URI || "mongodb://localhost:27017/practicaldb";
module.exports = async function connectDB(){
  try{
    await mongoose.connect(url);
    console.log("MongoDB connected");
  }catch(err){
    console.error("DB connect error", err);
    process.exit(1);
  }
}