const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const LostItems = sequelize.define("LostItems", {
  ItemID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  UserID: DataTypes.STRING(50),
  CategoryID: DataTypes.STRING(50),
  PhotoPath: DataTypes.STRING(255),
  Description: DataTypes.TEXT,
  LocationLose: DataTypes.STRING(255),
  ContactInfo: DataTypes.STRING(255),
  Status: DataTypes.STRING(50),
  DateLost: DataTypes.DATE,
}, {
  tableName: "lost_items",
  timestamps: false,
});

module.exports = LostItems;
