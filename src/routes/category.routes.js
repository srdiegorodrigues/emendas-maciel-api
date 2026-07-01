'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

/**
 * Módulo: Categorias
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  GET    /categories          -> listar categorias (público)
 *  POST   /categories          -> criar categoria (authenticate, authorize('admin'))
 *  PATCH  /categories/:id      -> editar categoria (authenticate, authorize('admin'))
 *  DELETE /categories/:id      -> remover categoria (authenticate, authorize('admin'))
 */

router.all('*', (req, res) => {
  res.status(501).json({
    success: false,
    error: { message: 'Endpoint ainda não implementado: Categorias. Ver README.' },
  });
});

module.exports = router;
