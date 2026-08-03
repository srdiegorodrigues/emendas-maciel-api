"use strict";

/**
 * Migration de exemplo, mostrando o padrão a seguir para as demais
 * tabelas (stores, categories, products, product_images, carts,
 * cart_items, orders, order_items, posts, tags, post_tags,
 * contact_messages, refresh_tokens).
 *
 * Gere as próximas com:
 *   npx sequelize-cli migration:generate --name create-stores
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("users", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(120), allowNull: false },
      email: { type: Sequelize.STRING(160), allowNull: false, unique: true },
      password_hash: { type: Sequelize.STRING(255), allowNull: false },
      role: {
        type: Sequelize.ENUM("admin", "artisan", "customer"),
        allowNull: false,
        defaultValue: "customer",
      },
      phone: { type: Sequelize.STRING(20), allowNull: true },
      avatar_url: { type: Sequelize.STRING(255), allowNull: true },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      deleted_at: { type: Sequelize.DATE, allowNull: true }, // soft delete (paranoid)
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("users");
  },
};
