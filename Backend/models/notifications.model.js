const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Notifications = sequelize.define("Notifications", {
  NotificationID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  UserID: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  Message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  // 🔹 separate read flags
  IsReadUser: {
    type: DataTypes.TINYINT,       // or DataTypes.BOOLEAN if you prefer
    allowNull: false,
    defaultValue: 0,               // 0 = unread, 1 = read
  },
  IsReadAdmin: {
    type: DataTypes.TINYINT,
    allowNull: false,
    defaultValue: 0,
  },

  CreatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: "notifications",
  timestamps: false,
});

module.exports = Notifications;
