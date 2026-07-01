'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Notificações no banco para o artesão (ex: "Você recebeu um novo pedido").
    await queryInterface.createTable('notifications', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        // Destinatário da notificação (geralmente o dono da store / artisan)
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      type: {
        type: Sequelize.ENUM('new_order', 'order_cancelled', 'low_stock', 'system'),
        allowNull: false,
      },
      title: { type: Sequelize.STRING(150), allowNull: false },
      message: { type: Sequelize.TEXT, allowNull: false },
      // Referência genérica ao registro relacionado (ex: id do pedido), sem FK
      // rígida, pois o tipo de referência muda conforme `type`.
      reference_id: { type: Sequelize.UUID, allowNull: true },
      read_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    await queryInterface.addIndex('notifications', ['user_id', 'read_at']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('notifications');
  },
};
