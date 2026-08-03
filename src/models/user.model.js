const { DataTypes, Model } = require("sequelize");

const ADDRESS_FIELDS = {
  mobilePhone: { type: DataTypes.STRING(20), allowNull: true, field: "mobile_phone" },
  postalCode:  { type: DataTypes.STRING(20), allowNull: true, field: "postal_code" },
  street:      { type: DataTypes.STRING(100), allowNull: true },
  houseNumber: { type: DataTypes.STRING(20), allowNull: true, field: "house_number" },
  complement:  { type: DataTypes.STRING(100), allowNull: true },
  neighborhood:{ type: DataTypes.STRING(100), allowNull: true },
  city:        { type: DataTypes.STRING(100), allowNull: true },
  state:       { type: DataTypes.STRING(2), allowNull: true },
  country:     { type: DataTypes.STRING(60), allowNull: true, defaultValue: "Brasil" },
};

module.exports = (sequelize) => {
  class User extends Model {}

  User.init(
    {
      id:           { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name:         { type: DataTypes.STRING(120), allowNull: false },
      email:        { type: DataTypes.STRING(160), allowNull: false, unique: true, validate: { isEmail: true } },
      passwordHash: { type: DataTypes.STRING(255), allowNull: false, field: "password_hash" },
      role: {
        type: DataTypes.ENUM("admin", "artisan", "customer"),
        allowNull: false,
        defaultValue: "customer",
      },
      phone:     { type: DataTypes.STRING(20), allowNull: true },
      avatarUrl: { type: DataTypes.STRING(255), allowNull: true, field: "avatar_url" },
      isActive:  { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: "is_active" },
      ...ADDRESS_FIELDS,
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      paranoid: true,
      defaultScope: { attributes: { exclude: ["passwordHash"] } },
      scopes:       { withPassword: { attributes: {} } },
    }
  );

  return User;
};
