const ApiError = require("../utils/ApiError");

/**
 * Restringe a rota a uma lista de papéis (role). Deve ser usado
 * sempre depois do middleware `authenticate`.
 *
 * Uso: router.post("/", authenticate, authorize("admin", "artisan"), handler)
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden("Você não tem permissão para executar esta ação."));
    }
    return next();
  };
}

module.exports = authorize;
