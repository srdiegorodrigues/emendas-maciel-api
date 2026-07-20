const NotificationRepository = require("../repositories/notification.repository");
const ApiError = require("../utils/ApiError");

class NotificationService {
  async listMyNotifications(userId) {
    return NotificationRepository.findByUser(userId);
  }

  async markAsRead(notificationId, userId) {
    const notification = await NotificationRepository.findById(notificationId);

    if (!notification) throw new ApiError(404, "Notificação não encontrada.");

    /*LEMBRAR DE ALTERAR
           Verificar o nome do campo do usuário.
        */

    if (notification.userId != userId)
      throw new ApiError(403, "Você não pode alterar essa notificação.");

    notification.read = true;

    return NotificationRepository.save(notification);
  }

  async markAllAsRead(userId) {
    return NotificationRepository.markAllAsRead(userId);
  }

  /*
   * Função interna utilizada pelo módulo Orders.
   */

  async createNewOrderNotification(userId, orderId) {
    return NotificationRepository.create({
      userId,
      type: "new_order",
      title: "Novo pedido",
      message: `Você recebeu um novo pedido (#${orderId})`,
      read: false,
    });
  }
}

module.exports = new NotificationService();
