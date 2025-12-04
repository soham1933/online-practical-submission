const router = require("express").Router();
const { auth, requireRole } = require("../middleware/authMiddleware");
const ctrl = require("../controllers/adminController");

router.get("/users", auth, requireRole("admin"), ctrl.getUsers);
router.get("/submissions", auth, requireRole("admin"), ctrl.getSubmissions);

module.exports = router;