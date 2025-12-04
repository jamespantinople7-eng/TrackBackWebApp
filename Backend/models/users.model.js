const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  UserID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  FirstName: DataTypes.STRING(100),
  LastName: DataTypes.STRING(100),
  Email: DataTypes.STRING(100),
  PasswordHash: DataTypes.STRING(255),
  BirthDate: DataTypes.DATE,
  Role: DataTypes.STRING(50),
  ProfilePath: DataTypes.STRING(255),
}, {
  tableName: "users",
  timestamps: false,
});

module.exports = User;
