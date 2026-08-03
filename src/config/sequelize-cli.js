require("dotenv").config();

const common = {
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "emendas_maciel",
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  dialect: "mariadb",
  define: { underscored: true },
};

// Configuração consumida pelo sequelize-cli (migrations/seeders).
// A aplicação em si usa src/config/database.js.
module.exports = {
  development: common,
  test: { ...common, database: `${common.database}_test` },
  production: common,
};
