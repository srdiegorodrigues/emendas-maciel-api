'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

/**
 * Módulo: Blog
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  GET    /posts                -> listar posts publicados (público)
 *  GET    /posts/:slug          -> detalhe de um post (público)
 *  POST   /posts                -> criar post (authenticate, authorize('admin'))
 *  PATCH  /posts/:id            -> editar post (authenticate, authorize('admin'))
 *  DELETE /posts/:id            -> remover post (authenticate, authorize('admin'))
 */

router.all('*', (req, res) => {
  res.status(501).json({
    success: false,
    error: { message: 'Endpoint ainda não implementado: Blog. Ver README.' },
  });
});

module.exports = router;
