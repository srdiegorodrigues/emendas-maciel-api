'use strict';

const ApiError = require('../utils/ApiError');

/**
 * Middleware de autorização por papel (RBAC).
 * Uso: router.post('/products', authenticate, authorize('artisan', 'admin'), controller.create)
 *
 * Deve ser usado SEMPRE depois do middleware `authenticate`.
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Não autenticado'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, 'Você não tem permissão para executar esta ação'));
    }
    return next();
  };
}

module.exports = authorize;
