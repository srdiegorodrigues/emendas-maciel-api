'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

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

router.all('*', (req, res) => {
  res.status(501).json({
    success: false,
    error: { message: 'Endpoint ainda não implementado: Usuários. Ver README.' },
  });
});

module.exports = router;
