"use strict";

/**
 * Remove a coluna category_id de products, que foi substituída pela
 * relação N:M via tabela category_product (migration 000015).
 */
module.exports = {
  async up(queryInterface) {
    // Remove a FK antes de remover a coluna
    try {
      await queryInterface.removeConstraint("products", "products_category_id_foreign");
    } catch (_) {
      // Ignora se a constraint não existir (banco novo criado diretamente pelas migrations)
    }
    await queryInterface.removeColumn("products", "category_id");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn("products", "category_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: { model: "categories", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });
  },
};
