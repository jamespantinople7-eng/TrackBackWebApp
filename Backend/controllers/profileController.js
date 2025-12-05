// controllers/profileController.js
const profileService = require("../services/profileService");
const { success, error } = require("../utils/response");

module.exports = {
  async getMe(req, res) {
    try {
      const userId = req.user.UserID;
      const profile = await profileService.getProfile(userId);
      return success(res, profile, "Profile loaded");
    } catch (err) {
      console.error("getMe error:", err);
      return error(res, err.message || "Failed to load profile");
    }
  },

  async updateMe(req, res) {
    try {
      const userId = req.user.UserID;

      // optional uploaded file
      let profilePath;
      if (req.file) {
        profilePath = `/uploads/${req.file.filename}`;
      }

      const payload = {
        FirstName: req.body.FirstName,
        LastName: req.body.LastName,
        Email: req.body.Email,
        BirthDate: req.body.BirthDate, // "YYYY-MM-DD"
      };

      if (profilePath) {
        payload.ProfilePath = profilePath;
      }

      const updated = await profileService.updateProfile(userId, payload);
      return success(res, updated, "Profile updated");
    } catch (err) {
      console.error("updateMe error:", err);
      return error(res, err.message || "Failed to update profile");
    }
  },

  async getStats(req, res) {
    try {
      const userId = req.user.UserID;
      const stats = await profileService.getUserStats(userId);
      return success(res, stats, "User stats loaded");
    } catch (err) {
      console.error("getStats error:", err);
      return error(res, err.message || "Failed to load stats");
    }
  },
};
