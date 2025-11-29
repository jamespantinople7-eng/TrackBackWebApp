const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const PasswordResetTokens = sequelize.define("PasswordResetTokens", {
  TokenID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  UserID: DataTypes.STRING(50),
  Token: DataTypes.STRING(255),
  IssuedAt: DataTypes.DATE,
  ExpirationTime: DataTypes.DATE,
}, {
  tableName: "password_reset_tokens",
  timestamps: false,
});

module.exports = PasswordResetTokens;
