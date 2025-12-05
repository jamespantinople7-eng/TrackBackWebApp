const { LostItems, User } = require("../models");
const generateID = require("../utils/generateID");

module.exports = {
  async createLostItem(data, userID, photoPath) {
    return await LostItems.create({
      ItemID: generateID(),
      UserID: userID,
      CategoryID: data.CategoryID,
      PhotoPath: photoPath,
      Description: data.Description,
      LocationLose: data.LocationLost,
      ContactInfo: data.ContactInfo,
      Status: "Pending",
      DateLost: data.DateLost,
    });
  },

  async getUserLostItems(userID) {
    return await LostItems.findAll({ where: { UserID: userID } });
  },

  async getAllLostItems() {
    return await LostItems.findAll({
      order: [["DateLost", "DESC"]],
    });
  },

  async getAllLostItemsWithUser() {
    return await LostItems.findAll({
      include: [
        {
          model: User,
          attributes: ["FirstName", "LastName", "Email"],
        },
      ],
      order: [["DateLost", "DESC"]],
    });
  },
};
