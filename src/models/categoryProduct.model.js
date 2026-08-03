const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class CategoryProduct extends Model {}

  CategoryProduct.init(
    {
      productId:  { type: DataTypes.INTEGER, allowNull: false, field: "product_id", primaryKey: true },
      categoryId: { type: DataTypes.INTEGER, allowNull: false, field: "category_id", primaryKey: true },
    },
    {
      sequelize,
      modelName: "CategoryProduct",
      tableName: "category_product",
      timestamps: false,
    }
  );

  return CategoryProduct;
};
