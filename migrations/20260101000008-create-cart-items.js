"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("cart_items", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      cart_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "carts", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      product_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "products", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      quantity: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
      // snapshot do preço no momento em que o item foi adicionado
      unit_price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });

    // garante que o mesmo produto não apareça duas vezes no mesmo carrinho
    await queryInterface.addIndex("cart_items", ["cart_id", "product_id"], {
      name: "idx_cart_items_cart_product",
      unique: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("cart_items");
  },
};
