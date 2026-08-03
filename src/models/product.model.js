const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class Product extends Model {}

  Product.init(
    {
      id:            { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      storeId:       { type: DataTypes.INTEGER, allowNull: false, field: "store_id" },
      // category_id removido — relação N:M via tabela category_product
      name:          { type: DataTypes.STRING(140), allowNull: false },
      slug:          { type: DataTypes.STRING(160), allowNull: false, unique: true },
      description:   { type: DataTypes.TEXT, allowNull: true },
      price:         { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      stockQuantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: "stock_quantity" },
      sku:           { type: DataTypes.STRING(60), allowNull: true },
      isActive:      { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: "is_active" },
      isFeatured:    { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: "is_featured" },
    },
    {
      sequelize,
      modelName: "Product",
      tableName: "products",
      paranoid: true,
    }
  );

  return Product;
};
