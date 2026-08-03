const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class CartItem extends Model {}

  CartItem.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      cartId: { type: DataTypes.INTEGER, allowNull: false, field: "cart_id" },
      productId: { type: DataTypes.INTEGER, allowNull: false, field: "product_id" },
      quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
      unitPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false, field: "unit_price" }, // snapshot do preço no momento da adição
    },
    { sequelize, modelName: "CartItem", tableName: "cart_items" }
  );

  return CartItem;
};
