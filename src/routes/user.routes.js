'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');
const validate = require('../middlewares/validate.middleware');
const userController = require('../controllers/user.controller');
const { updateRules } = require('../validators/user.validator')
/**
 * Módulo: Usuários
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  GET    /users/me           -> perfil do usuário autenticado (authenticate)
 *  PATCH  /users/me           -> atualizar próprio perfil (authenticate)
 *  GET    /users              -> listar usuários (authenticate, authorize('admin'))
 *  PATCH  /users/:id/status   -> ativar/desativar usuário (authenticate, authorize('admin'))
 */

// Lista Usuário
router.get('/me', authenticate, userController.list);

// Editar o usuário
router.patch('/me', authenticate, updateRules, validate, userController.update);


// Listar todos usuário
router.get('/', authenticate, authorize('admin'), userController.listAll);

// Editar um usuário (adm)
router.patch('/:id/status', authenticate, authorize('admin'), updateRules, validate, userController.updateAdmin);

module.exports = router;
