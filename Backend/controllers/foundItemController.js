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

  async getAllAdmin(req, res) {
    try {
      const items = await foundItemService.getAllItemsWithUser();
      return success(res, items);
    } catch (err) {
      return error(res, err.message);
    }
  },

  // ---------------- ADMIN: APPROVE FOUND ITEM ----------------
  async approve(req, res) {
    try {
      const { id } = req.params;

      // use the service helper we defined
      const item = await foundItemService.approveItem(id);

      // notify the original reporter
      try {
        const msg =
          "Your found item has been approved by the administrator and is now visible on the dashboard.";
        await notificationService.createNotification(item.UserID, msg);
      } catch (notifyErr) {
        console.error(
          "Failed to create approval notification:",
          notifyErr.message
        );
      }

      return success(res, item, "Found item approved.");
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },

  // ---------------- ADMIN: REJECT FOUND ITEM ----------------
  async reject(req, res) {
    try {
      const { id } = req.params;

      const item = await foundItemService.rejectItem(id);

      // notify the original reporter
      try {
        const msg =
          "Your found item has been reviewed by the administrator but was rejected.";
        await notificationService.createNotification(item.UserID, msg);
      } catch (notifyErr) {
        console.error(
          "Failed to create rejection notification:",
          notifyErr.message
        );
      }

      return success(res, item, "Found item rejected.");
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },
};
