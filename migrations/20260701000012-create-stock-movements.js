'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Log de auditoria de toda alteração de estoque. Toda alteração em
    // products.stock_quantity DEVE gerar uma linha aqui, dentro da mesma
    // transação do banco (ver README, seção "Controle de estoque").
    await queryInterface.createTable('stock_movements', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      product_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'products', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      order_id: {
        // Pode ser nulo quando o ajuste é manual (ex: artesão corrigindo o estoque).
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'orders', key: 'id' },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },
      type: {
        type: Sequelize.ENUM('order_decrement', 'order_cancel_increment', 'manual_adjustment'),
        allowNull: false,
      },
      quantity: {
        // Positivo = entrada de estoque, negativo = saída.
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      balance_after: { type: Sequelize.INTEGER, allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    await queryInterface.addIndex('stock_movements', ['product_id']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('stock_movements');
  },
};
