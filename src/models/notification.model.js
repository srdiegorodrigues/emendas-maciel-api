'use strict';

module.exports = (sequelize, DataTypes) => {
  const Notification = sequelize.define(
    'Notification',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      userId: { type: DataTypes.UUID, allowNull: false, field: 'user_id' },
      type: {
        type: DataTypes.ENUM('new_order', 'order_cancelled', 'low_stock', 'system'),
        allowNull: false,
      },
      title: { type: DataTypes.STRING(150), allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
      referenceId: { type: DataTypes.UUID, allowNull: true, field: 'reference_id' },
      readAt: { type: DataTypes.DATE, allowNull: true, field: 'read_at' },
    },
    { tableName: 'notifications', underscored: true },
  );

  Notification.associate = (models) => {
    Notification.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  };

  return Notification;
};
