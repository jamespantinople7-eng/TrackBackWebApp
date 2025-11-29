const { Claims } = require("../models");
const generateID = require("../utils/generateID");

module.exports = {
  async createClaim(itemID, userID) {
    return Claims.create({
      ClaimID: generateID(),
      ItemID: itemID,
      ClaimerID: userID,
      Status: "Pending",
      DateRequested: new Date()
    });
  },

  async approveClaim(claimID) {
    return Claims.update(
      { Status: "Approved", DateResolved: new Date() },
      { where: { ClaimID: claimID } }
    );
  }
};
