const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItemStatusHistory = sequelize.define("ItemStatusHistory", {
  HistoryID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  ItemID: DataTypes.STRING(50),
  OldStatus: DataTypes.STRING(50),
  NewStatus: DataTypes.STRING(50),
  ChangedAt: DataTypes.DATE,
  ChangedBy: DataTypes.STRING(50),
}, {
  tableName: "item_status_history",
  timestamps: false,
});

module.exports = ItemStatusHistory;
