const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class ProductImage extends Model {}

  ProductImage.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      productId: { type: DataTypes.INTEGER, allowNull: false, field: "product_id" },
      url: { type: DataTypes.STRING(255), allowNull: false },
      altText: { type: DataTypes.STRING(160), allowNull: true, field: "alt_text" },
      position: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      isPrimary: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: "is_primary" },
    },
    {
      sequelize,
      modelName: "ProductImage",
      tableName: "product_images",
      timestamps: true,
      updatedAt: false,
    }
  );

  return ProductImage;
};
