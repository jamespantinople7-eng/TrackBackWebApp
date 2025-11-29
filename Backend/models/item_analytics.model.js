const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItemAnalytics = sequelize.define("ItemAnalytics", {
  AnalyticID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  ItemID: DataTypes.STRING(50),
  DateRecorded: DataTypes.DATE,
  ActionType: DataTypes.STRING(50),
  CountValue: DataTypes.INTEGER,
}, {
  tableName: "item_analytics",
  timestamps: false,
});

module.exports = ItemAnalytics;
