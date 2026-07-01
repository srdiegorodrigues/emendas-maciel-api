'use strict';

module.exports = (sequelize, DataTypes) => {
  const RefreshToken = sequelize.define(
    'RefreshToken',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      userId: { type: DataTypes.UUID, allowNull: false, field: 'user_id' },
      tokenHash: { type: DataTypes.STRING(255), allowNull: false, unique: true, field: 'token_hash' },
      revoked: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      replacedByTokenHash: { type: DataTypes.STRING(255), allowNull: true, field: 'replaced_by_token_hash' },
      userAgent: { type: DataTypes.STRING(255), allowNull: true, field: 'user_agent' },
      ipAddress: { type: DataTypes.STRING(45), allowNull: true, field: 'ip_address' },
      expiresAt: { type: DataTypes.DATE, allowNull: false, field: 'expires_at' },
    },
    {
      tableName: 'refresh_tokens',
      underscored: true,
    },
  );

  RefreshToken.associate = (models) => {
    RefreshToken.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  };

  return RefreshToken;
};
