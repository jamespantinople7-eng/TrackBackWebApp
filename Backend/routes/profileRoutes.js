const express = require("express");
const router = express.Router();

const controller = require("../controllers/profileController");
const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload"); // same multer you use for photos

// GET /api/profile/me  -> current user profile
router.get("/me", auth, controller.getMe);

// PUT /api/profile/me  -> update profile + optional picture
// field name "profilePic" for the file
router.put(
  "/me",
  auth,
  upload.single("profilePic"),
  controller.updateMe
);

router.get("/me/stats", auth, controller.getStats);


module.exports = router;
