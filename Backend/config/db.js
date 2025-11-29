const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("trackbackdb", "root", "@dmin123", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

module.exports = sequelize;
