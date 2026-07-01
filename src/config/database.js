require('dotenv').config();

/**
 * Este arquivo é lido tanto pelo sequelize-cli (migrations/seeders)
 * quanto pelo models/index.js (conexão da aplicação).
 * Por isso ele usa `module.exports` simples, sem importar src/config/env.js.
 */
const base = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  dialect: process.env.DB_DIALECT || 'mysql',
  logging: false,
  define: {
    underscored: true, // colunas em snake_case no banco (ex: created_at)
    timestamps: true,
  },
};

module.exports = {
  development: { ...base, database: process.env.DB_NAME || 'emendas_maciel_dev' },
  test: { ...base, database: (process.env.DB_NAME || 'emendas_maciel') + '_test', logging: false },
  production: {
    ...base,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};
