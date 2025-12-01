const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("trackbackdb", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

module.exports = sequelize;
