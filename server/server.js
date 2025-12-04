// server/server.js (important parts)
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

connectDB();

// register routes (keep your existing ones)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/submissions", require("./routes/submissionRoutes"));
app.use("/api/practicals", require("./routes/practicalRoutes"));
// add assignments route (create new file/server route below)
app.use("/api/assignments", require("./routes/assignmentRoutes"));

const PORT = process.env.PORT || 5000;

// create HTTP server and attach socket.io
const http = require("http");
const server = http.createServer(app);
const socketManager = require("./socket");
const io = socketManager.init(server);
app.set("io", io); // make io accessible in controllers via req.app.get('io')

server.listen(PORT, () => console.log(`Server running on ${PORT}`));
