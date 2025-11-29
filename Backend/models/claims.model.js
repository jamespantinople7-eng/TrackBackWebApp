const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Claims = sequelize.define("Claims", {
  ClaimID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  ItemID: DataTypes.STRING(50),
  ClaimerID: DataTypes.STRING(50),
  Status: DataTypes.STRING(50),
  DateRequested: DataTypes.DATE,
  DateResolved: DataTypes.DATE,
}, {
  tableName: "claims",
  timestamps: false,
});

module.exports = Claims;
