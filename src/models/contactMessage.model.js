'use strict';

module.exports = (sequelize, DataTypes) => {
  const ContactMessage = sequelize.define(
    'ContactMessage',
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: { type: DataTypes.STRING(150), allowNull: false },
      email: { type: DataTypes.STRING(150), allowNull: false, validate: { isEmail: true } },
      subject: { type: DataTypes.STRING(200), allowNull: true },
      message: { type: DataTypes.TEXT, allowNull: false },
      status: {
        type: DataTypes.ENUM('new', 'read', 'answered'),
        allowNull: false,
        defaultValue: 'new',
      },
    },
    { tableName: 'contact_messages', underscored: true },
  );

  return ContactMessage;
};
