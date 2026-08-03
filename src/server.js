const app = require("./app");
const env = require("./config/env");
const { connectDatabase } = require("./config/database");
const logger = require("./utils/logger");

async function bootstrap() {
  try {
    await connectDatabase();

    const server = app.listen(env.port, () => {
      logger.info(`Emendas de Maciel API rodando na porta ${env.port} (${env.nodeEnv})`);
      logger.info(`Prefixo da API: ${env.apiPrefix}`);
    });

    const shutdown = (signal) => {
      logger.info(`Recebido ${signal}. Encerrando servidor...`);
      server.close(() => {
        logger.info("Servidor encerrado.");
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (err) {
    logger.error("Falha ao iniciar a aplicação:");
    logger.error(err);
    process.exit(1);
  }
}

bootstrap();
