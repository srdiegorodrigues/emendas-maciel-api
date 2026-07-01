'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('orders', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      },
      order_number: { type: Sequelize.STRING(20), allowNull: false, unique: true },
      status: {
        // pending -> paid -> shipped -> delivered, ou cancelled em qualquer ponto antes de shipped.
        type: Sequelize.ENUM('pending', 'paid', 'shipped', 'delivered', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
      },
      subtotal: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      shipping_cost: { type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
      total: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      // Snapshot do endereço de entrega no momento da compra (não referencia users.address_*
      // porque o usuário pode alterar o endereço depois do pedido feito).
      shipping_address_street: { type: Sequelize.STRING(200), allowNull: false },
      shipping_address_number: { type: Sequelize.STRING(20), allowNull: false },
      shipping_address_complement: { type: Sequelize.STRING(100), allowNull: true },
      shipping_address_neighborhood: { type: Sequelize.STRING(100), allowNull: false },
      shipping_address_city: { type: Sequelize.STRING(100), allowNull: false },
      shipping_address_state: { type: Sequelize.STRING(2), allowNull: false },
      shipping_address_zip_code: { type: Sequelize.STRING(9), allowNull: false },
      notes: { type: Sequelize.TEXT, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    await queryInterface.addIndex('orders', ['user_id']);
    await queryInterface.addIndex('orders', ['status']);
    await queryInterface.addIndex('orders', ['order_number']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('orders');
  },
};
