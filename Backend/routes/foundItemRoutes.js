const express = require("express");
const router = express.Router();
const controller = require("../controllers/foundItemController");
const auth = require("../middlewares/authMiddleware");
const log = require("../middlewares/logMiddleware");
const upload = require("../middlewares/upload");
const isAdmin = require("../middlewares/adminMiddleware");

router.post("/", auth, upload.single("photo"), log("Create Item"), controller.create);
router.get("/", auth, controller.getAll);
router.get("/me", auth, controller.myItems);

router.get("/admin/all", auth, isAdmin, controller.getAllAdmin);

router.patch("/:id/approve", auth, isAdmin, log("Approve Found Item"), controller.approve);
router.patch("/:id/reject", auth, isAdmin, log("Reject Found Item"), controller.reject);

module.exports = router;
