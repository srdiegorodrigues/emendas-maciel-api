'use strict';

module.exports = (sequelize, DataTypes) => {
  const PasswordReset = sequelize.define(
    'PasswordReset',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      userId: { type: DataTypes.UUID, allowNull: false, field: 'user_id' },
      tokenHash: { type: DataTypes.STRING(255), allowNull: false, unique: true, field: 'token_hash' },
      usedAt: { type: DataTypes.DATE, allowNull: true, field: 'used_at' },
      expiresAt: { type: DataTypes.DATE, allowNull: false, field: 'expires_at' },
    },
    { tableName: 'password_resets', underscored: true },
  );

  PasswordReset.associate = (models) => {
    PasswordReset.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  };

  return PasswordReset;
};
