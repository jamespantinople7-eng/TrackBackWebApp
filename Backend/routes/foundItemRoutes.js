const express = require("express");
const router = express.Router();
const controller = require("../controllers/foundItemController");
const auth = require("../middlewares/authMiddleware");
const log = require("../middlewares/logMiddleware");

router.post("/", auth, log("Create Item"), controller.create);
router.get("/me", auth, controller.myItems);

module.exports = router;
