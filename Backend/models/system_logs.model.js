const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const SystemLogs = sequelize.define("SystemLogs", {
  LogID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  UserID: DataTypes.STRING(50),
  ActionType: DataTypes.STRING(50),
  Description: DataTypes.TEXT,
  Timestamp: DataTypes.DATE,
}, {
  tableName: "system_logs",
  timestamps: false,
});

module.exports = SystemLogs;
