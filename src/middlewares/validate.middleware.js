const { validationResult } = require("express-validator");
const ApiError = require("../utils/ApiError");

/**
 * Executa as regras do express-validator declaradas na rota e,
 * se houver erros, encaminha um ApiError 400 padronizado.
 *
 * Uso: router.post("/", validators.createStore, validate, controller.create)
 */
function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const details = result.array().map((err) => ({
    field: err.path,
    message: err.msg,
  }));

  return next(ApiError.badRequest("Dados de entrada inválidos.", details));
}

module.exports = validate;
