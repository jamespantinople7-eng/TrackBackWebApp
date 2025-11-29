const claimService = require("../services/claimService");
const { success, error } = require("../utils/response");

module.exports = {
  async create(req, res) {
    try {
      const claim = await claimService.createClaim(
        req.params.itemID,
        req.user.UserID
      );
      return success(res, claim, "Claim submitted");
    } catch (err) {
      return error(res, err.message);
    }
  },

  async approve(req, res) {
    try {
      await claimService.approveClaim(req.params.claimID);
      return success(res, null, "Claim approved");
    } catch (err) {
      return error(res, err.message);
    }
  }
};
