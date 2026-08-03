const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class District extends Model {}

  District.init(
    {
      id:       { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name:     { type: DataTypes.STRING(100), allowNull: false, unique: true },
      slug:     { type: DataTypes.STRING(120), allowNull: false, unique: true },
      isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: "is_active" },
    },
    {
      sequelize,
      modelName: "District",
      tableName: "districts",
    }
  );

  return District;
};
