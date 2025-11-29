const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Notifications = sequelize.define("Notifications", {
  NotificationID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  UserID: DataTypes.STRING(50),
  Message: DataTypes.TEXT,
  IsRead: DataTypes.TINYINT,
  CreatedAt: DataTypes.DATE,
}, {
  tableName: "notifications",
  timestamps: false,
});

module.exports = Notifications;
