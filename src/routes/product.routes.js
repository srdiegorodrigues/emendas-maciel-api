'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');

/**
 * Módulo: Produtos
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  GET    /products                 -> listar/buscar produtos publicados (público, com filtros)
 *  GET    /products/:slug           -> detalhe de um produto (público)
 *  POST   /products                 -> criar produto (authenticate, authorize('artisan'))
 *  PATCH  /products/:id             -> editar produto (authenticate, authorize('artisan'), dono)
 *  DELETE /products/:id             -> remover produto (authenticate, authorize('artisan'), dono)
 *  POST   /products/:id/images      -> upload de imagem (uploadProductImage.single('image'))
 */

router.all('*', (req, res) => {
  res.status(501).json({
    success: false,
    error: { message: 'Endpoint ainda não implementado: Produtos. Ver README.' },
  });
});

module.exports = router;
