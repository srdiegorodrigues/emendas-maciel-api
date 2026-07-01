'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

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

router.all('*', (req, res) => {
  res.status(501).json({
    success: false,
    error: { message: 'Endpoint ainda não implementado: Lojas (Stores). Ver README.' },
  });
});

module.exports = router;
