const authService = require("../services/authService");
const passwordService = require("../services/passwordService");
const { success, created, error } = require("../utils/response");

module.exports = {
  async register(req, res) {
    try {
      const user = await authService.register(req.body);
      return created(res, user, "User registered");
    } catch (err) {
      return error(res, err.message);
    }
  },

  async login(req, res) {
    try {
      const data = await authService.login(req.body);
      return success(res, data, "Login successful");
    } catch (err) {
      return error(res, err.message);
    }
  },

  async sendOtp(req, res) {
    try {
      await passwordService.sendOtp(req.body.Email);
      return success(res, null, "OTP sent to email");
    } catch (err) {
      return error(res, err.message);
    }
  },

  async verifyOtp(req, res) {
    try {
      await passwordService.verifyOtp(req.body.Email, req.body.OTP);
      return success(res, null, "OTP verified");
    } catch (err) {
      return error(res, err.message);
    }
  },

  async resetPassword(req, res) {
    try {
      await passwordService.resetPassword(req.body.Email, req.body.Password);
      return success(res, null, "Password updated");
    } catch (err) {
      return error(res, err.message);
    }
  }
};
