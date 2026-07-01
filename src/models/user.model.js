'use strict';

/**
 * Model: User
 * Tabela: users
 *
 * Este model está 100% implementado como EXEMPLO de referência.
 * Use-o como molde para completar os demais models "TODO" desta pasta.
 */
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: { type: DataTypes.STRING(150), allowNull: false },
      email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
      },
      passwordHash: { type: DataTypes.STRING(255), allowNull: false, field: 'password_hash' },
      phone: { type: DataTypes.STRING(20), allowNull: true },
      role: {
        type: DataTypes.ENUM('admin', 'artisan', 'customer'),
        allowNull: false,
        defaultValue: 'customer',
      },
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
      tableName: 'users',
      underscored: true,
      paranoid: true, // habilita soft delete (usa deleted_at)
      defaultScope: {
        attributes: { exclude: ['passwordHash'] }, // nunca retornar o hash por padrão
      },
      scopes: {
        withPassword: { attributes: {} }, // use User.scope('withPassword') só no fluxo de login
      },
    },
  );

  User.associate = (models) => {
    User.hasOne(models.Store, { foreignKey: 'userId', as: 'store' });
    User.hasMany(models.RefreshToken, { foreignKey: 'userId', as: 'refreshTokens' });
    User.hasOne(models.Cart, { foreignKey: 'userId', as: 'cart' });
    User.hasMany(models.Order, { foreignKey: 'userId', as: 'orders' });
    User.hasMany(models.Review, { foreignKey: 'userId', as: 'reviews' });
    User.hasMany(models.Post, { foreignKey: 'authorId', as: 'posts' });
    User.hasMany(models.Notification, { foreignKey: 'userId', as: 'notifications' });
    User.hasMany(models.PasswordReset, { foreignKey: 'userId', as: 'passwordResets' });
  };

  return User;
};
