"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("order_items", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      order_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "orders", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      product_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "products", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT", // mantém histórico mesmo se o produto for removido
      },
      quantity: { type: Sequelize.INTEGER, allowNull: false },
      // snapshot: preço e nome no momento da compra, independente de alterações futuras no produto
      unit_price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      product_name: { type: Sequelize.STRING(140), allowNull: false },
    });

    await queryInterface.addIndex("order_items", ["order_id"], { name: "idx_order_items_order_id" });
    await queryInterface.addIndex("order_items", ["product_id"], { name: "idx_order_items_product_id" });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("order_items");
  },
};
