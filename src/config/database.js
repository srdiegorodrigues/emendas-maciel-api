const { Sequelize } = require("sequelize");
const env = require("./env");
const logger = require("../utils/logger");

const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: "mariadb",
  logging: env.nodeEnv === "development" ? (msg) => logger.debug(msg) : false,
  define: {
    underscored: true,
    paranoid: false, // habilitado individualmente nos models que precisam (User, Store, Product, Post)
  },
  pool: {
    max: 10,
    min: 0,
    acquire: 30_000,
    idle: 10_000,
  },
});

async function connectDatabase() {
  await sequelize.authenticate();
  logger.info("Conexão com o banco de dados estabelecida com sucesso.");
}

module.exports = { sequelize, connectDatabase };
