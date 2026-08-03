"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("notifications", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      type:    { type: Sequelize.STRING(80), allowNull: false },
      data:    { type: Sequelize.JSON, allowNull: false },
      read_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });

    await queryInterface.addIndex("notifications", ["user_id", "read_at"], {
      name: "idx_notifications_user_read",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("notifications");
  },
};
