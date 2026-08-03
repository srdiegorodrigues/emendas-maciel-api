const rateLimit = require("express-rate-limit");
const env = require("./env");
const ApiError = require("../utils/ApiError");

function buildLimiter({ windowMs, max, message }) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, next) => {
      next(new ApiError(429, "RATE_LIMIT_EXCEEDED", message));
    },
  });
}

const generalLimiter = buildLimiter({
  ...env.rateLimit.general,
  message: "Muitas requisições. Tente novamente em instantes.",
});

const authLimiter = buildLimiter({
  ...env.rateLimit.auth,
  message: "Muitas tentativas de autenticação. Tente novamente mais tarde.",
});

const contactLimiter = buildLimiter({
  ...env.rateLimit.contact,
  message: "Muitas mensagens enviadas. Tente novamente mais tarde.",
});

module.exports = { generalLimiter, authLimiter, contactLimiter };
