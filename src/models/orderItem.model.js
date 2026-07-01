'use strict';

module.exports = (sequelize, DataTypes) => {
  const OrderItem = sequelize.define(
    'OrderItem',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      orderId: { type: DataTypes.UUID, allowNull: false, field: 'order_id' },
      productId: { type: DataTypes.UUID, allowNull: false, field: 'product_id' },
      productNameSnapshot: { type: DataTypes.STRING(150), allowNull: false, field: 'product_name_snapshot' },
      unitPriceSnapshot: { type: DataTypes.DECIMAL(10, 2), allowNull: false, field: 'unit_price_snapshot' },
      quantity: { type: DataTypes.INTEGER, allowNull: false },
      subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    },
    { tableName: 'order_items', underscored: true },
  );

  OrderItem.associate = (models) => {
    OrderItem.belongsTo(models.Order, { foreignKey: 'orderId', as: 'order' });
    OrderItem.belongsTo(models.Product, { foreignKey: 'productId', as: 'product' });
    OrderItem.hasOne(models.Review, { foreignKey: 'orderItemId', as: 'review' });
  };

  return OrderItem;
};
