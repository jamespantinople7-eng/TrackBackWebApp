const foundItemService = require("../services/foundItemService");
const { success, created, error } = require("../utils/response");

module.exports = {
  async create(req, res) {
    try {
      const item = await foundItemService.createItem(req.body, req.user.UserID);
      return created(res, item, "Item reported");
    } catch (err) {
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
  }
};
