const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class ContactMessage extends Model {}

  ContactMessage.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING(120), allowNull: false },
      email: { type: DataTypes.STRING(160), allowNull: false },
      phone: { type: DataTypes.STRING(20), allowNull: true },
      subject: { type: DataTypes.STRING(160), allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
      status: { type: DataTypes.ENUM("unread", "read", "replied"), allowNull: false, defaultValue: "unread" },
      ipAddress: { type: DataTypes.STRING(45), allowNull: true, field: "ip_address" },
    },
    { sequelize, modelName: "ContactMessage", tableName: "contact_messages", updatedAt: false }
  );

  return ContactMessage;
};
