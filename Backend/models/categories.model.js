const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Categories = sequelize.define("Categories", {
  CategoryID: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  CategoryName: DataTypes.STRING(100),
}, {
  tableName: "categories",
  timestamps: false,
});

module.exports = Categories;
