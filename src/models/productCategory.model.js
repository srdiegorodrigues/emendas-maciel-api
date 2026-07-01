'use strict';

module.exports = (sequelize, DataTypes) => {
  const ProductCategory = sequelize.define(
    'ProductCategory',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      productId: { type: DataTypes.UUID, allowNull: false, field: 'product_id' },
      categoryId: { type: DataTypes.UUID, allowNull: false, field: 'category_id' },
    },
    {
      tableName: 'product_categories',
      underscored: true,
    },
  );

  // Não precisa de associate: esta é a tabela de junção usada em
  // belongsToMany() nos models Product e Category.
  return ProductCategory;
};
