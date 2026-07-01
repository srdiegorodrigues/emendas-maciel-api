'use strict';

module.exports = (sequelize, DataTypes) => {
  const Store = sequelize.define(
    'Store',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      userId: { type: DataTypes.UUID, allowNull: false, unique: true, field: 'user_id' },
      name: { type: DataTypes.STRING(150), allowNull: false },
      slug: { type: DataTypes.STRING(170), allowNull: false, unique: true },
      description: { type: DataTypes.TEXT, allowNull: true },
      logoUrl: { type: DataTypes.STRING(255), allowNull: true, field: 'logo_url' },
      addressStreet: { type: DataTypes.STRING(200), allowNull: true, field: 'address_street' },
      addressNumber: { type: DataTypes.STRING(20), allowNull: true, field: 'address_number' },
      addressComplement: { type: DataTypes.STRING(100), allowNull: true, field: 'address_complement' },
      addressNeighborhood: { type: DataTypes.STRING(100), allowNull: true, field: 'address_neighborhood' },
      addressCity: { type: DataTypes.STRING(100), allowNull: true, field: 'address_city' },
      addressState: { type: DataTypes.STRING(2), allowNull: true, field: 'address_state' },
      addressZipCode: { type: DataTypes.STRING(9), allowNull: true, field: 'address_zip_code' },
      isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: 'is_active' },
    },
    {
      tableName: 'stores',
      underscored: true,
      paranoid: true,
    },
  );

  Store.associate = (models) => {
    Store.belongsTo(models.User, { foreignKey: 'userId', as: 'owner' });
    Store.hasMany(models.Product, { foreignKey: 'storeId', as: 'products' });
  };

  return Store;
};
