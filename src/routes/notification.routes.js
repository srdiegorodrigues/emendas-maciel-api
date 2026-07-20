"use strict";

const express = require("express");
const router = express.Router();
const authenticate = require("../middlewares/auth.middleware");
const NotificationController = require("../controllers/notification.controller");
const NotificationValidator = require("../validators/notification.validator");

/**
 * Módulo: Notificações
 *
 * TODO (desenvolvedor júnior): implementar seguindo o padrão do módulo
 * /src/routes/auth.routes.js + /src/controllers/auth.controller.js +
 * /src/services/auth.service.js + /src/repositories/user.repository.js.
 *
 * Consulte o README, seção "Mapa de rotas" e "Regras de negócio por módulo"
 * para a lista completa de endpoints, papéis permitidos e validações.
 *
 * Rotas esperadas neste módulo:

 *  GET    /notifications             -> listar notificações do usuário autenticado
 *  PATCH  /notifications/:id/read    -> marcar como lida
 *  PATCH  /notifications/read-all    -> marcar todas como lidas
 */

router.use(authenticate);

router.get("/", NotificationController.listMyNotifications);

router.patch(
  "/:id/read",
  NotificationValidator.validateRead,
  NotificationController.markAsRead,
);

router.patch("/read-all", NotificationController.markAllAsRead);

module.exports = router;
