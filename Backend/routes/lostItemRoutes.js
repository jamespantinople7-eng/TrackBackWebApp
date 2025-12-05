const express = require("express");
const router = express.Router();
const controller = require("../controllers/lostItemController");
const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");
const log = require("../middlewares/logMiddleware");

router.post("/", auth, upload.single("photo"), log("Report Lost Item"), controller.create);
router.get("/me", auth, controller.myItems);
router.get("/", auth, controller.getAll);
router.get("/admin/all", auth, controller.getAllAdmin);

module.exports = router;
