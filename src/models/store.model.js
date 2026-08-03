const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class Store extends Model {}

  Store.init(
    {
      id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      userId:      { type: DataTypes.INTEGER, allowNull: false, field: "user_id" },
      name:        { type: DataTypes.STRING(120), allowNull: false },
      slug:        { type: DataTypes.STRING(140), allowNull: false, unique: true },
      description: { type: DataTypes.TEXT, allowNull: true },
      phone:       { type: DataTypes.STRING(20), allowNull: true },
      mobilePhone: { type: DataTypes.STRING(20), allowNull: true, field: "mobile_phone" },
      logoUrl:     { type: DataTypes.STRING(255), allowNull: true, field: "logo_url" },
      bannerUrl:   { type: DataTypes.STRING(255), allowNull: true, field: "banner_url" },
      isActive:    { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: "is_active" },
      // endereço da loja (equivalente ao Laravel)
      postalCode:   { type: DataTypes.STRING(20), allowNull: true, field: "postal_code" },
      street:       { type: DataTypes.STRING(100), allowNull: true },
      houseNumber:  { type: DataTypes.STRING(20), allowNull: true, field: "house_number" },
      complement:   { type: DataTypes.STRING(100), allowNull: true },
      neighborhood: { type: DataTypes.STRING(100), allowNull: true },
      city:         { type: DataTypes.STRING(100), allowNull: true },
      state:        { type: DataTypes.STRING(2), allowNull: true },
      country:      { type: DataTypes.STRING(60), allowNull: true, defaultValue: "Brasil" },
      // distrito/segmento — usados pelo front-end "Produtores Ouro Preto"
      // para localizar e classificar a loja (ex.: "São Bartolomeu" / "artesanato")
      district:     { type: DataTypes.STRING(100), allowNull: true },
      segment:      { type: DataTypes.STRING(40), allowNull: true },
    },
    {
      sequelize,
      modelName: "Store",
      tableName: "stores",
      paranoid: true,
    }
  );

  return Store;
};
