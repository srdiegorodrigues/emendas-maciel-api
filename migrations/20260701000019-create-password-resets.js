'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('password_resets', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      // O token enviado por e-mail nunca é salvo em texto puro — apenas o hash SHA-256.
      token_hash: { type: Sequelize.STRING(255), allowNull: false, unique: true },
      used_at: { type: Sequelize.DATE, allowNull: true },
      expires_at: { type: Sequelize.DATE, allowNull: false }, // recomendado: 1 hora
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    await queryInterface.addIndex('password_resets', ['user_id']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('password_resets');
  },
};
