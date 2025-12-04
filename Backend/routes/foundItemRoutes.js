const express = require("express");
const router = express.Router();
const controller = require("../controllers/foundItemController");
const auth = require("../middlewares/authMiddleware");
const log = require("../middlewares/logMiddleware");
const upload = require("../middlewares/upload");

router.post("/", auth, upload.single("photo"), log("Create Item"), controller.create);
router.get("/", auth, controller.getAll);
router.get("/me", auth, controller.myItems);

module.exports = router;
