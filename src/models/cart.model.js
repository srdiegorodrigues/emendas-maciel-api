const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class Cart extends Model {}
  Cart.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      userId: { type: DataTypes.INTEGER, allowNull: true, field: "user_id" }, // nulo = carrinho de visitante
      sessionId: { type: DataTypes.STRING(80), allowNull: true, field: "session_id" },
      expiresAt: { type: DataTypes.DATE, allowNull: true, field: "expires_at" },
    },
    { sequelize, modelName: "Cart", tableName: "carts" }
  );

  return Cart;
};
