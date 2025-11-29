const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Archive = sequelize.define("Archive", {
  ArchiveID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  ItemID: DataTypes.STRING(50),
  Reason: DataTypes.TEXT,
  ArchivedAt: DataTypes.DATE,
}, {
  tableName: "archive",
  timestamps: false,
});

module.exports = Archive;
