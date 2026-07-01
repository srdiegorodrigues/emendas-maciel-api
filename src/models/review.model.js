'use strict';

module.exports = (sequelize, DataTypes) => {
  const Review = sequelize.define(
    'Review',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      productId: { type: DataTypes.UUID, allowNull: false, field: 'product_id' },
      userId: { type: DataTypes.UUID, allowNull: false, field: 'user_id' },
      orderItemId: { type: DataTypes.UUID, allowNull: false, unique: true, field: 'order_item_id' },
      rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1, max: 5 },
      },
      comment: { type: DataTypes.TEXT, allowNull: true },
    },
    { tableName: 'reviews', underscored: true },
  );

  Review.associate = (models) => {
    Review.belongsTo(models.Product, { foreignKey: 'productId', as: 'product' });
    Review.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    Review.belongsTo(models.OrderItem, { foreignKey: 'orderItemId', as: 'orderItem' });
  };

  return Review;
};
