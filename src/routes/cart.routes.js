'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

/**
 * Módulo: Carrinho
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  GET    /cart                -> ver carrinho atual (authenticate, authorize('customer'))
 *  POST   /cart/items          -> adicionar item (authenticate, authorize('customer'))
 *  PATCH  /cart/items/:id      -> alterar quantidade (authenticate, authorize('customer'))
 *  DELETE /cart/items/:id      -> remover item (authenticate, authorize('customer'))
 */

router.all('*', (req, res) => {
  res.status(501).json({
    success: false,
    error: { message: 'Endpoint ainda não implementado: Carrinho. Ver README.' },
  });
});

module.exports = router;
