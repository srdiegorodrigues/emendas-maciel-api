'use strict';

const app = require('./app');
const env = require('./config/env');
const { sequelize } = require('./models');
const logger = require('./utils/logger');

async function start() {
  try {
    await sequelize.authenticate();
    logger.info('Conexão com o banco de dados estabelecida com sucesso.');

    app.listen(env.port, () => {
      logger.info(`API rodando em http://localhost:${env.port}${env.apiPrefix}`);
    });
  } catch (err) {
    logger.error('Não foi possível iniciar a aplicação: ' + err.message);
    process.exit(1);
  }
}

start();
