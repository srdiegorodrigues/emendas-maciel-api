'use strict';

module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    'Product',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      storeId: { type: DataTypes.UUID, allowNull: false, field: 'store_id' },
      name: { type: DataTypes.STRING(150), allowNull: false },
      slug: { type: DataTypes.STRING(170), allowNull: false, unique: true },
      description: { type: DataTypes.TEXT, allowNull: true },
      price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      stockQuantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'stock_quantity' },
      material: { type: DataTypes.STRING(150), allowNull: true },
      isHandmade: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: 'is_handmade' },
      status: {
        type: DataTypes.ENUM('draft', 'published', 'archived'),
        allowNull: false,
        defaultValue: 'draft',
      },
    },
    {
      tableName: 'products',
      underscored: true,
      paranoid: true,
    },
  );

  Product.associate = (models) => {
    Product.belongsTo(models.Store, { foreignKey: 'storeId', as: 'store' });
    Product.hasMany(models.ProductImage, { foreignKey: 'productId', as: 'images' });
    Product.hasMany(models.Review, { foreignKey: 'productId', as: 'reviews' });
    Product.belongsToMany(models.Category, {
      through: models.ProductCategory,
      foreignKey: 'productId',
      otherKey: 'categoryId',
      as: 'categories',
    });
  };

  return Product;
};
