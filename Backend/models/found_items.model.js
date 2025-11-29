const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const FoundItems = sequelize.define("FoundItems", {
  ItemID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  UserID: DataTypes.STRING(50),
  CategoryID: DataTypes.STRING(50),
  PhotoPath: DataTypes.STRING(255),
  Description: DataTypes.TEXT,
  LocationFound: DataTypes.STRING(255),
  ContactInfo: DataTypes.STRING(255),
  Status: DataTypes.STRING(50),
  DateReported: DataTypes.DATE,
}, {
  tableName: "found_items",
  timestamps: false,
});

module.exports = FoundItems;
