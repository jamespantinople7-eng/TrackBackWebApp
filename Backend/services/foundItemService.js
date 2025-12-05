const { FoundItems, User, Categories } = require("../models");
const generateID = require("../utils/generateID");

 async function setStatus(itemId, status) {
    const item = await FoundItems.findByPk(itemId);
    if (!item) throw new Error("Item not found");

    item.Status = status;
    await item.save();

    return item;
  }

module.exports = {
  async createItem(data, userID) {
    return await FoundItems.create({
      ItemID: generateID(),
      UserID: userID,
      CategoryID: data.CategoryID,
      PhotoPath: data.PhotoPath,
      Description: data.Description,
      LocationFound: data.LocationFound,
      ContactInfo: data.ContactInfo,
      Status: "Admin Approval",
      DateReported: new Date()
    });
  },

  async getUserItems(userID) {
    return await FoundItems.findAll({ where: { UserID: userID } });
  },

  async getAllItems() {
    return await FoundItems.findAll({
      order: [["DateReported", "DESC"]], // newest first (optional)
    });
  },

  async getAllItemsWithUser() {
    return await FoundItems.findAll({
      include: [
        {
          model: User,
          attributes: ["UserID", "FirstName", "LastName", "Email"],
        },
        {
          model: Categories,
          attributes: ["CategoryID", "CategoryName"],
        },
      ],
      order: [["DateReported", "DESC"]],
    });
  },

 

  async approveItem(itemID) {
    return await setStatus(itemID, "Available");
  },

  async rejectItem(itemID) {
    return await setStatus(itemID, "Rejected");
  },


};
