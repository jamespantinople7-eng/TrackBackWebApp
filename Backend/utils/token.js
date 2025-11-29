const jwt = require("jsonwebtoken");

module.exports = {
  generateAccessToken(payload) {
    return jwt.sign(payload, "SECRET_KEY", { expiresIn: "1d" });
  },
  verifyToken(token) {
    return jwt.verify(token, "SECRET_KEY");
  }
}
