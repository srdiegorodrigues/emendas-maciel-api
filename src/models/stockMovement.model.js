'use strict';

module.exports = (sequelize, DataTypes) => {
  const StockMovement = sequelize.define(
    'StockMovement',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      productId: { type: DataTypes.UUID, allowNull: false, field: 'product_id' },
      orderId: { type: DataTypes.UUID, allowNull: true, field: 'order_id' },
      type: {
        type: DataTypes.ENUM('order_decrement', 'order_cancel_increment', 'manual_adjustment'),
        allowNull: false,
      },
      quantity: { type: DataTypes.INTEGER, allowNull: false },
      balanceAfter: { type: DataTypes.INTEGER, allowNull: false, field: 'balance_after' },
    },
    { tableName: 'stock_movements', underscored: true },
  );

  StockMovement.associate = (models) => {
    StockMovement.belongsTo(models.Product, { foreignKey: 'productId', as: 'product' });
    StockMovement.belongsTo(models.Order, { foreignKey: 'orderId', as: 'order' });
  };

  return StockMovement;
};
