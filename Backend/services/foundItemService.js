const { FoundItems } = require("../models");
const generateID = require("../utils/generateID");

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
      Status: "Pending",
      DateReported: new Date()
    });
  },

  async getUserItems(userID) {
    return await FoundItems.findAll({ where: { UserID: userID } });
  }
};
