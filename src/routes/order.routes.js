'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

/**
 * Módulo: Pedidos
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  POST   /orders                  -> converter carrinho em pedido (authenticate, authorize('customer'))
 *  GET    /orders                  -> listar meus pedidos ou, se artisan, pedidos da loja
 *  GET    /orders/:id              -> detalhe do pedido (dono do pedido, dono da loja, ou admin)
 *  PATCH  /orders/:id/status       -> mudar status (authenticate, authorize('artisan','admin'))
 *  PATCH  /orders/:id/cancel       -> cancelar pedido (authenticate)
 */

router.all('*', (req, res) => {
  res.status(501).json({
    success: false,
    error: { message: 'Endpoint ainda não implementado: Pedidos. Ver README.' },
  });
});

module.exports = router;
