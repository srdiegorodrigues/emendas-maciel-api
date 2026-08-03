"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("orders", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT", // não apaga usuário com pedidos
      },
      store_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "stores", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT", // não apaga loja com pedidos
      },
      status: {
        type: Sequelize.ENUM("pending", "confirmed", "processing", "shipped", "delivered", "cancelled"),
        allowNull: false,
        defaultValue: "pending",
      },
      subtotal: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      shipping_cost: { type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
      discount: { type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
      total: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      // endereço de entrega armazenado como snapshot JSON (não depende de tabela de endereços)
      shipping_address: { type: Sequelize.JSON, allowNull: true },
      notes: { type: Sequelize.TEXT, allowNull: true },
      tracking_code: { type: Sequelize.STRING(80), allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });

    await queryInterface.addIndex("orders", ["user_id"], { name: "idx_orders_user_id" });
    await queryInterface.addIndex("orders", ["store_id"], { name: "idx_orders_store_id" });
    await queryInterface.addIndex("orders", ["status"], { name: "idx_orders_status" });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("orders");
  },
};
