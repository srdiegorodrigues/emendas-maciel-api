'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

const orderController = require('../controllers/order.controller');

/**
 * Módulo: Pedidos
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção 'Mapa de rotas' e 'Regras de negócio por módulo'
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  POST   /orders                  -> converter carrinho em pedido (authenticate, authorize('customer'))
 *  GET    /orders                  -> listar meus pedidos ou, se artisan, pedidos da loja
 *  GET    /orders/:orderId              -> detalhe do pedido (dono do pedido, dono da loja, ou admin)
 *  PATCH  /orders/:orderId/status       -> mudar status (authenticate, authorize('artisan','admin'))
 *  PATCH  /orders/:orderId/cancel       -> cancelar pedido (authenticate)
 */

router.post(
  '/orders',
  authenticate,
  authorize('customer'),
  orderController.createOrderFromCart,
);
router.get('/orders', authenticate, orderController.listOrders);
router.get('/orders/:orderId', authenticate, orderController.getOrder);
router.patch(
  '/orders/:orderId/status',
  authenticate,
  authorize('artisan', 'admin'),
  orderController.updateStatus,
);
router.patch(
  '/orders/:orderId/cancel',
  authenticate,
  orderController.cancelOrder,
);

module.exports = router;
