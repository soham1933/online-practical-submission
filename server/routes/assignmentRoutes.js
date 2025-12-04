const router = require("express").Router();
const { auth, requireRole } = require("../middleware/authMiddleware");
const ctrl = require("../controllers/assignmentController");

// Teachers can create assignments. You may also allow admin by adding requireRole('admin') or multiple checks.
router.post("/", auth, requireRole("teacher"), ctrl.create);
router.get("/", auth, ctrl.list);
router.get("/:id", auth, ctrl.get);
router.get("/:id/submissions", auth, requireRole("teacher"), ctrl.listSubmissions);

module.exports = router;
