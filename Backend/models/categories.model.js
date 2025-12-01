const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Categories = sequelize.define(
  "Categories",
  {
    CategoryID: {
      type: DataTypes.STRING(50),
      primaryKey: true,
    },
    CategoryName: DataTypes.STRING(100),
  },
  {
    tableName: "categories",
    timestamps: false,
  }
);

// 🔹 Dummy data (same as your INSERT)
const defaultCategories = [
  { CategoryID: "1", CategoryName: "ID Cards" },
  { CategoryID: "2", CategoryName: "Wallets / Bags" },
  { CategoryID: "3", CategoryName: "Electronics" },
  { CategoryID: "4", CategoryName: "Clothing" },
  { CategoryID: "5", CategoryName: "Documents" },
  { CategoryID: "6", CategoryName: "Personal" },
];

// 🔹 Auto-seed when this model file is loaded
(async () => {
  try {
    // ensure table exists (optional if you use migrations)
    await Categories.sync();

    const count = await Categories.count();
    if (count === 0) {
      await Categories.bulkCreate(defaultCategories);
      console.log("✅ Categories dummy data inserted");
    }
  } catch (err) {
    console.error("Error seeding Categories:", err.message);
  }
})();

module.exports = Categories;
