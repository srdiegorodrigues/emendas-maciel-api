const ApiError = require("../utils/ApiError");
const logger = require("../utils/logger");
const env = require("../config/env");

/**
 * Middleware central de erros. Converte qualquer erro lançado na
 * aplicação (ApiError ou não) no envelope de erro padronizado,
 * sem vazar stack trace para o cliente em produção.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let error = err;

  if (!(error instanceof ApiError)) {
    logger.error(err);
    error = ApiError.internal(
      env.nodeEnv === "production" ? "Erro interno do servidor." : err.message
    );
  } else if (error.statusCode >= 500) {
    logger.error(err);
  }

  res.status(error.statusCode).json({
    success: false,
    error: {
      code: error.code,
      message: error.message,
      ...(error.details ? { details: error.details } : {}),
    },
  });
}

module.exports = errorHandler;
