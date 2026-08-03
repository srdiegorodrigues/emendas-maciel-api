const express = require("express");
const cors = require("cors");
const path = require("path");

const env = require("./config/env");
const corsOptions = require("./config/cors");
const helmetMiddleware = require("./config/helmet");
const { generalLimiter } = require("./config/rateLimiter");

const routes = require("./routes/index");
const notFoundHandler = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

// ---------- Segurança e parsing ----------
app.use(helmetMiddleware);
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(generalLimiter);

// ---------- Arquivos estáticos (imagens de produtos) ----------
// As imagens ficam em uploads/products/<id>/<uuid>.jpg e são servidas
// em /uploads/products/<id>/<uuid>.jpg — a URL é armazenada assim na tabela product_images.
app.use(
  `/${env.upload.dir}`,
  express.static(path.join(process.cwd(), env.upload.dir))
);

// ---------- Rotas ----------
app.use(env.apiPrefix, routes);

// ---------- 404 e tratamento de erros (sempre por último) ----------
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
