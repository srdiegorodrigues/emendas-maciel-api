"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("carts", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      // user_id nulo = carrinho de visitante (identificado por session_id)
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        unique: true, // cada usuário tem no máximo 1 carrinho ativo
        references: { model: "users", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      session_id: { type: Sequelize.STRING(80), allowNull: true, unique: true },
      expires_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });

    await queryInterface.addIndex("carts", ["session_id"], { name: "idx_carts_session_id" });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("carts");
  },
};
