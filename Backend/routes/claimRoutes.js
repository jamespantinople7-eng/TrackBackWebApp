const express = require("express");
const router = express.Router();
const controller = require("../controllers/claimController");
const auth = require("../middlewares/authMiddleware");
const admin = require("../middlewares/adminMiddleware");

router.post("/:itemID", auth, controller.create);
router.put("/approve/:claimID", auth, admin, controller.approve);

module.exports = router;
