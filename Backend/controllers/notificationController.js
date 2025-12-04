// controllers/notificationController.js
const notificationService = require("../services/notificationService");
const { success, created, error } = require("../utils/response");

module.exports = {
  // GET /api/notifications/my
  async getMyNotifications(req, res) {
    try {
      const notifications = await notificationService.getUserNotifications(
        req.user.UserID
      );
      return success(res, notifications);
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },

  // GET /api/notifications/admin
  async getAllNotifications(req, res) {
    try {
      const notifications = await notificationService.getAllNotifications();
      return success(res, notifications);
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },

  // PATCH /api/notifications/:id/read-user
  async markUserRead(req, res) {
    try {
      const { id } = req.params;
      await notificationService.markUserRead(id, req.user.UserID);
      return success(res, null, "Notification marked as read (user).");
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },

  // PATCH /api/notifications/:id/read-admin
  async markAdminRead(req, res) {
    try {
      const { id } = req.params;
      await notificationService.markAdminRead(id);
      return success(res, null, "Notification marked as read (admin).");
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },
};
