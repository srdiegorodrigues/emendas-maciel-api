'use strict';

/**
 * Erro padronizado da aplicação. Lance este erro em qualquer camada
 * (controller, service, repository) e o middleware de erro global
 * converte automaticamente na resposta HTTP correta.
 *
 * Exemplo:
 *   throw new ApiError(404, 'Produto não encontrado');
 */
class ApiError extends Error {
  constructor(statusCode, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
