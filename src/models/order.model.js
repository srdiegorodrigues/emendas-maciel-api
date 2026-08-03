const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class Order extends Model {}

  Order.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      userId: { type: DataTypes.INTEGER, allowNull: false, field: "user_id" },
      storeId: { type: DataTypes.INTEGER, allowNull: false, field: "store_id" }, // MVP: 1 pedido por loja
      status: {
        type: DataTypes.ENUM("pending", "confirmed", "processing", "shipped", "delivered", "cancelled"),
        allowNull: false,
        defaultValue: "pending",
      },
      subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      shippingCost: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0, field: "shipping_cost" },
      discount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
      total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      shippingAddress: { type: DataTypes.JSON, allowNull: true, field: "shipping_address" },
      notes: { type: DataTypes.TEXT, allowNull: true },
      trackingCode: { type: DataTypes.STRING(80), allowNull: true, field: "tracking_code" },
    },
    { sequelize, modelName: "Order", tableName: "orders" }
  );

  return Order;
};
