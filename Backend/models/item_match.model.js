const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItemMatch = sequelize.define("ItemMatch", {
  MatchID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  PotentialOwnerID: DataTypes.STRING(50),
  FoundItemID: DataTypes.STRING(50),
  MatchScore: DataTypes.INTEGER,
  Status: DataTypes.STRING(50),
  CreatedAt: DataTypes.DATE,
}, {
  tableName: "item_match",
  timestamps: false,
});

module.exports = ItemMatch;
