const { Claims, FoundItems } = require("../models");
const generateID = require("../utils/generateID");

module.exports = {
  async createClaim(itemID, userID) {
    // create the claim
    const claim = await Claims.create({
      ClaimID: generateID(),
      ItemID: itemID,
      ClaimerID: userID,
      Status: "Pending",
      DateRequested: new Date()
    });

    // ⬇️ also set the found item status to "Pending"
    await FoundItems.update(
      { Status: "Pending" },
      { where: { ItemID: itemID } }
    );

    return claim;
  },

  async approveClaim(claimID) {
    // you can also update the item to "Claimed" here if you want
    return Claims.update(
      { Status: "Approved", DateResolved: new Date() },
      { where: { ClaimID: claimID } }
    );
  }
};
