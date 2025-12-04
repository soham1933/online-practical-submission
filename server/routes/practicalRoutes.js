const router = require("express").Router();
const { auth, requireRole } = require("../middleware/authMiddleware");
const ctrl = require("../controllers/practicalController");

router.post("/", auth, requireRole("admin"), ctrl.create);
router.get("/", ctrl.list);

module.exports = router;