const lostItemService = require("../services/lostItemService");
const notificationService = require("../services/notificationService");
const { success, created, error } = require("../utils/response");

module.exports = {
  async create(req, res) {
    try {
      const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

      const item = await lostItemService.createLostItem(
        req.body,
        req.user.UserID,
        photoPath
      );

      // notify user
      const msg = "Your lost item report has been submitted.";
      notificationService.createNotification(req.user.UserID, msg);

      return created(res, item, "Lost item successfully reported.");
    } catch (err) {
      console.error(err);
      return error(res, err.message);
    }
  },

  async myItems(req, res) {
    try {
      const items = await lostItemService.getUserLostItems(req.user.UserID);
      return success(res, items);
    } catch (err) {
      return error(res, err.message);
    }
  },

  async getAll(req, res) {
    try {
      const items = await lostItemService.getAllLostItems();
      return success(res, items);
    } catch (err) {
      return error(res, err.message);
    }
  },

  async getAllAdmin(req, res) {
  try {
    const items = await lostItemService.getAllLostItemsWithUser();
    return success(res, items);
  } catch (err) {
    return error(res, err.message);
  }
}
};
