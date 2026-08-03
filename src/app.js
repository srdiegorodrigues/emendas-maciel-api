'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const env = require('./config/env');
const routes = require('./routes');
const usersRoutes = require('../src/routes/user.routes');
const { errorHandler, notFoundHandler } = require('./middlewares/error.middleware');

const app = express();

// --- Segurança e infraestrutura básica ---
// IMPORTANTE: precisa vir ANTES de qualquer rota, senão as rotas
// ficam sem helmet/cors/rate-limit e sem req.body parseado.
app.use(helmet());
app.use(cors({ origin: env.cors.origin }));
app.use(compression());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(env.env === 'production' ? 'combined' : 'dev'));


// Arquivos enviados (fotos de produtos, capas de posts)
app.use('/uploads', express.static('uploads'));

// Rate limit global (limites específicos por rota podem ser adicionados
// dentro de cada arquivo de rotas, ex: login com limite mais restrito).
app.use(
  rateLimit({
    windowMs: env.rateLimit.windowMs,
    max: env.rateLimit.max,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

app.use('/users', usersRoutes);

// --- Rotas da API ---
app.use(env.apiPrefix, routes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// --- Tratamento de erros (sempre por último) ---
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
