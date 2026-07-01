'use strict';

module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define(
    'Order',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      userId: { type: DataTypes.UUID, allowNull: false, field: 'user_id' },
      orderNumber: { type: DataTypes.STRING(20), allowNull: false, unique: true, field: 'order_number' },
      status: {
        type: DataTypes.ENUM('pending', 'paid', 'shipped', 'delivered', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
      },
      subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      shippingCost: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0, field: 'shipping_cost' },
      total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      shippingAddressStreet: { type: DataTypes.STRING(200), allowNull: false, field: 'shipping_address_street' },
      shippingAddressNumber: { type: DataTypes.STRING(20), allowNull: false, field: 'shipping_address_number' },
      shippingAddressComplement: { type: DataTypes.STRING(100), allowNull: true, field: 'shipping_address_complement' },
      shippingAddressNeighborhood: { type: DataTypes.STRING(100), allowNull: false, field: 'shipping_address_neighborhood' },
      shippingAddressCity: { type: DataTypes.STRING(100), allowNull: false, field: 'shipping_address_city' },
      shippingAddressState: { type: DataTypes.STRING(2), allowNull: false, field: 'shipping_address_state' },
      shippingAddressZipCode: { type: DataTypes.STRING(9), allowNull: false, field: 'shipping_address_zip_code' },
      notes: { type: DataTypes.TEXT, allowNull: true },
    },
    { tableName: 'orders', underscored: true },
  );

  Order.associate = (models) => {
    Order.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    Order.hasMany(models.OrderItem, { foreignKey: 'orderId', as: 'items' });
    Order.hasMany(models.StockMovement, { foreignKey: 'orderId', as: 'stockMovements' });
  };

  return Order;
};
