const NotificationService = require("../services/notification.service");

class NotificationController {
  async listMyNotifications(req, res, next) {
    try {
      const notifications = await NotificationService.listMyNotifications(
        req.user.id,
      );
      return res.json(notifications);
    } catch (error) {
      return next(error);
    }
  }

  async markAsRead(req, res, next) {
    try {
      const notification = await NotificationService.markAsRead(
        req.params.id,
        req.user.id,
      );
      return res.json(notification);
    } catch (error) {
      return next(error);
    }
  }

  async markAllAsRead(req, res, next) {
    try {
      await NotificationService.markAllAsRead(req.user.id);
      return res.json({
        message: "Todas notificações foram marcadas como lidas.",
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new NotificationController();
