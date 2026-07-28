'use strict';

const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');
const validate = require('../middlewares/validate.middleware');
const contactController = require('../controllers/contact.controller');
const { createRules } = require('../validators/contact.validator');

/**
 * Módulo: Contato
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  POST   /contact              -> enviar mensagem de contato (público, rate limit rígido)
 *  GET    /contact               -> listar mensagens (authenticate, authorize('admin'))
 *  PATCH  /contact/:id/status    -> marcar como lida/respondida (authenticate, authorize('admin'))
 */
// Limite mais restrito nas rotas sensíveis de autenticação (força bruta).
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

// Criar Contato
router.post('/', authLimiter, createRules, validate, contactController.create);

// Listar Contatos
router.get('/', authenticate, authorize('admin'), contactController.list);

// Excluir contato
router.patch('/:id/status', authenticate, authorize('admin'), contactController.update);

module.exports = router;
