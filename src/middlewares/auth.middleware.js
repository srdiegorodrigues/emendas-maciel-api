'use strict';

const { verifyAccessToken } = require('../utils/jwt.util');
const ApiError = require('../utils/ApiError');

/**
 * Middleware de autenticação. Espera um header:
 *   Authorization: Bearer <access_token>
 *
 * Se válido, popula req.user = { id, role } e chama next().
 */
function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
      throw new ApiError(401, 'Token de acesso não informado');
    }

    const payload = verifyAccessToken(token);
    req.user = { id: payload.sub, role: payload.role };
    return next();
  } catch (err) {
    return next(new ApiError(401, 'Token de acesso inválido ou expirado'));
  }
}

module.exports = authenticate;
