const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class RefreshToken extends Model {}

  RefreshToken.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      userId: { type: DataTypes.INTEGER, allowNull: false, field: "user_id" },
      tokenHash: { type: DataTypes.STRING(255), allowNull: false, field: "token_hash" },
      expiresAt: { type: DataTypes.DATE, allowNull: false, field: "expires_at" },
      revoked: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      ipAddress: { type: DataTypes.STRING(45), allowNull: true, field: "ip_address" },
      userAgent: { type: DataTypes.STRING(255), allowNull: true, field: "user_agent" },
    },
    {
      sequelize,
      modelName: "RefreshToken",
      tableName: "refresh_tokens",
      timestamps: true,
      updatedAt: false,
    }
  );

  return RefreshToken;
};
