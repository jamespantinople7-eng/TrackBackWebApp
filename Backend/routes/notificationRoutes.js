// routes/notificationRoutes.js
const express = require("express");
const router = express.Router();

const controller = require("../controllers/notificationController");
const auth = require("../middlewares/authMiddleware");
const isAdmin = require("../middlewares/isAdminMiddleware");

// user: list own notifications
router.get("/my", auth, controller.getMyNotifications);

// user: mark one notification as read
router.patch("/:id/read-user", auth, controller.markUserRead);

// admin: list all notifications
router.get("/admin", auth, isAdmin, controller.getAllNotifications);

// admin: mark one notification as read (admin-side)
router.patch("/:id/read-admin", auth, isAdmin, controller.markAdminRead);

module.exports = router;
