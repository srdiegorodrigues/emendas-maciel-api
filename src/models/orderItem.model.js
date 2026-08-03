const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class OrderItem extends Model {}

  OrderItem.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      orderId: { type: DataTypes.INTEGER, allowNull: false, field: "order_id" },
      productId: { type: DataTypes.INTEGER, allowNull: false, field: "product_id" },
      quantity: { type: DataTypes.INTEGER, allowNull: false },
      unitPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false, field: "unit_price" }, // snapshot
      productName: { type: DataTypes.STRING(140), allowNull: false, field: "product_name" }, // snapshot
    },
    { sequelize, modelName: "OrderItem", tableName: "order_items", timestamps: false }
  );

  return OrderItem;
};
