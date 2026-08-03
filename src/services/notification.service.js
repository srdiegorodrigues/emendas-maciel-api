const { Notification } = require("../models");

/**
 * Serviço de notificações — equivalente ao sistema de notificações
 * via database do Laravel (Notification::send / $user->notify(...)).
 *
 * Tipos de notificação disponíveis:
 *   "new_order"  → artisan recebeu um novo pedido na sua loja
 */
const notificationService = {
  /**
   * Cria uma notificação para o dono de uma loja.
   * Chamado no order.service ao criar um pedido.
   */
  async notifyNewOrder(userId, { orderId, storeId, storeName, total }) {
    return Notification.create({
      userId,
      type: "new_order",
      data: { orderId, storeId, storeName, total },
    });
  },

  async list(userId) {
    return Notification.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
      limit: 50,
    });
  },

  async countUnread(userId) {
    const { Op } = require("sequelize");
    return Notification.count({ where: { userId, readAt: { [Op.is]: null } } });
  },

  async markAsRead(notificationId, userId) {
    const n = await Notification.findOne({ where: { id: notificationId, userId } });
    if (!n) return null;
    return n.update({ readAt: new Date() });
  },

  async markAllAsRead(userId) {
    return Notification.update(
      { readAt: new Date() },
      { where: { userId, readAt: null } }
    );
  },
};

module.exports = notificationService;
