const helmet = require("helmet");

// Configuração padrão do Helmet (cabeçalhos HTTP de segurança: CSP, HSTS, X-Frame-Options etc.)
const helmetMiddleware = helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }, // permite servir imagens de produtos para outras origens
});

module.exports = helmetMiddleware;
