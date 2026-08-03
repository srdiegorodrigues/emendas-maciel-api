const { DataTypes, Model } = require("sequelize");

/**
 * Notificações persistidas em banco — equivalente ao sistema de
 * notificações via database do Laravel (StoreReceiveNewOrder).
 * O frontend pode fazer polling em GET /notifications para exibir alertas.
 */
module.exports = (sequelize) => {
  class Notification extends Model {}

  Notification.init(
    {
      id:     { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      userId: { type: DataTypes.INTEGER, allowNull: false, field: "user_id" }, // destinatário (artisan)
      type:   { type: DataTypes.STRING(80), allowNull: false }, // ex.: "new_order"
      data:   { type: DataTypes.JSON, allowNull: false },       // payload livre: { orderId, storeName, ... }
      readAt: { type: DataTypes.DATE, allowNull: true, field: "read_at" },
    },
    {
      sequelize,
      modelName: "Notification",
      tableName: "notifications",
      updatedAt: false,
    }
  );

  return Notification;
};
