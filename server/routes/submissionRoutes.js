const router = require("express").Router();
const upload = require("../middleware/upload");
const ctrl = require("../controllers/submissionController");
const { auth, requireRole } = require("../middleware/authMiddleware");

// allow multiple files (up to 5)
router.post("/upload", upload.array("files", 5), ctrl.create);
router.get("/", ctrl.list);
router.get("/:id", ctrl.getOne);
// teachers (or admin) update status
router.put("/:id/status", auth, requireRole("teacher"), ctrl.updateStatus);

module.exports = router;
