'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

const reviewController = require('../controllers/review.controller');

/**
 * Módulo: Avaliações
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  POST   /reviews             -> avaliar produto comprado (authenticate, authorize('customer'))
 *  GET    /reviews/product/:productId -> listar avaliações de um produto (público)
 */

router.post('/reviews',authenticate,authorize('customer'),reviewController.createReview);
router.get('/reviews/product/:productId',reviewController.listProductReviews);

module.exports = router;
