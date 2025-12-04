const foundItemService = require("../services/foundItemService");
const notificationService = require("../services/notificationService"); // 🔹 NEW
const { success, created, error } = require("../utils/response");

module.exports = {
  async create(req, res) {
    try {
      const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

      const data = {
        ...req.body,
        PhotoPath: photoPath,
      };

      const item = await foundItemService.createItem(data, req.user.UserID);

      // 🔹 Create notification for the user
      const message =
        "Your found item has been submitted and is waiting for admin approval before it appears on the dashboard.";
      try {
        await notificationService.createNotification(req.user.UserID, message);
      } catch (notifyErr) {
        console.error("Failed to create notification:", notifyErr.message);
        // do NOT fail the request just because notification failed
      }

      return created(
        res,
        item,
        "Found item submitted. It needs admin approval before it appears on the dashboard."
      );
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },

  async myItems(req, res) {
    try {
      const items = await foundItemService.getUserItems(req.user.UserID);
      return success(res, items);
    } catch (err) {
      return error(res, err.message);
    }
  },

  async getAll(req, res) {
    try {
      const items = await foundItemService.getAllItems();
      return success(res, items);
    } catch (err) {
      return error(res, err.message);
    }
  },
};
