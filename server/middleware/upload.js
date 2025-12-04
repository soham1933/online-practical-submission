// server/middleware/upload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ensure uploads dir exists
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // keep original name with timestamp prefix to avoid collisions
    const safeName = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, safeName);
  }
});

// file filter (allow pdf/doc/docx and common images if you want)
const fileFilter = (req, file, cb) => {
  // allow everything by default; to restrict use logic below:
  // const allowed = /pdf|msword|officedocument/;
  // if (allowed.test(file.mimetype) || file.originalname.match(/\.(pdf|docx|doc|pptx|ppt)$/i)) cb(null, true);
  cb(null, true);
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
