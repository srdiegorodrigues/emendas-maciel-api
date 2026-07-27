'use strict';

const express = require('express');
const router = express.Router();
const storeController = require('../controllers/store.controller');
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');
const validate = require('../middlewares/validate.middleware');
const { createRules, updateRules } = require('../validators/store.validator');

/**
 * Módulo: Lojas (Stores)
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  POST   /stores             -> criar loja e promover usuário a 'artisan' (authenticate)
 *  GET    /stores              -> listar lojas ativas (público)
 *  GET    /stores/:slug        -> detalhe de uma loja + produtos (público)
 *  PATCH  /stores/me           -> editar a própria loja (authenticate, authorize('artisan'))
 */

// Criar loja
router.post('/', authenticate, createRules, validate, storeController.create);

// Listar lojas
router.get('/', storeController.list);

// Listar uma loja
router.get('/:slug', storeController.findBySlug);

// Editar a própria loja
router.patch('/me', authenticate, authorize('artisan', 'admin'), updateRules, validate, storeController.update);

module.exports = router;
