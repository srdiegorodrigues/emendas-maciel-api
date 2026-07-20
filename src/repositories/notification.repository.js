const { Notification } = require("../models");

class NotificationRepository {
  findByUser(userId) {
    return Notification.findAll({
      where: {
        userId,
      },
      order: [["createdAt", "DESC"]],
    });
  }

  findById(id) {
    return Notification.findByPk(id);
  }
  save(notification) {
    return notification.save();
  }

  markAllAsRead(userId) {
    return Notification.update(
      {
        readAt: new Date(),
      },

      {
        where: {
          userId,
        },
      },
    );
  }

  create(data) {
    return Notification.create(data);
  }
}

module.exports = new NotificationRepository();
