'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      name: { type: Sequelize.STRING(150), allowNull: false },
      email: { type: Sequelize.STRING(150), allowNull: false, unique: true },
      password_hash: { type: Sequelize.STRING(255), allowNull: false },
      phone: { type: Sequelize.STRING(20), allowNull: true },
      role: {
        // RBAC simples via enum. Um usuário "artisan" também é dono de UMA store (MVP).
        type: Sequelize.ENUM('admin', 'artisan', 'customer'),
        allowNull: false,
        defaultValue: 'customer',
      },
      // --- Endereço embutido (correção aplicada após comparar com projeto de referência) ---
      address_street: { type: Sequelize.STRING(200), allowNull: true },
      address_number: { type: Sequelize.STRING(20), allowNull: true },
      address_complement: { type: Sequelize.STRING(100), allowNull: true },
      address_neighborhood: { type: Sequelize.STRING(100), allowNull: true },
      address_city: { type: Sequelize.STRING(100), allowNull: true },
      address_state: { type: Sequelize.STRING(2), allowNull: true },
      address_zip_code: { type: Sequelize.STRING(9), allowNull: true },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
      deleted_at: { type: Sequelize.DATE, allowNull: true }, // soft delete
    });

    await queryInterface.addIndex('users', ['email']);
    await queryInterface.addIndex('users', ['role']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('users');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_users_role";').catch(() => {});
  },
};
