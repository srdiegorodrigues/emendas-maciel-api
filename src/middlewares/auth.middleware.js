const jwt = require("jsonwebtoken");
const env = require("../config/env");
const ApiError = require("../utils/ApiError");
const catchAsync = require("../utils/catchAsync");

/**
 * Exige um access token JWT válido no header Authorization: Bearer <token>.
 * Popula req.user com { id, role }.
 */
const authenticate = catchAsync(async (req, res, next) => {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw ApiError.unauthorized("Token de acesso ausente.");
  }

  try {
    const payload = jwt.verify(token, env.jwt.accessSecret);
    req.user = { id: payload.sub, role: payload.role };
    return next();
  } catch (err) {
    throw ApiError.unauthorized("Token de acesso inválido ou expirado.");
  }
});

/**
 * Versão opcional: se houver token válido, popula req.user;
 * caso contrário, segue como visitante (req.user undefined).
 * Útil em rotas como o carrinho, que aceitam sessão de visitante.
 */
function optionalAuthenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme === "Bearer" && token) {
    try {
      const payload = jwt.verify(token, env.jwt.accessSecret);
      req.user = { id: payload.sub, role: payload.role };
    } catch (err) {
      // token inválido: segue como visitante, sem lançar erro
    }
  }
  next();
}

module.exports = { authenticate, optionalAuthenticate };
