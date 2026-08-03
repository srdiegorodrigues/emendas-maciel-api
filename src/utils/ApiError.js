/**
 * Erro de aplicação padronizado. Sempre lançado pelas camadas de
 * service/controller e tratado pelo middleware de erro central.
 */
class ApiError extends Error {
  constructor(statusCode, code, message, details = undefined) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message, details) {
    return new ApiError(400, "VALIDATION_ERROR", message, details);
  }
  static unauthorized(message = "Não autenticado.") {
    return new ApiError(401, "UNAUTHORIZED", message);
  }
  static forbidden(message = "Permissão insuficiente.") {
    return new ApiError(403, "FORBIDDEN", message);
  }
  static notFound(message = "Recurso não encontrado.") {
    return new ApiError(404, "NOT_FOUND", message);
  }
  static conflict(message = "Conflito de dados.") {
    return new ApiError(409, "CONFLICT", message);
  }
  static unprocessable(message = "Regra de negócio violada.") {
    return new ApiError(422, "UNPROCESSABLE_ENTITY", message);
  }
  static internal(message = "Erro interno do servidor.") {
    return new ApiError(500, "INTERNAL_ERROR", message);
  }
}

module.exports = ApiError;
