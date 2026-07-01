'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stores', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      // MVP: 1 loja por artesão -> unique em user_id garante essa regra no banco.
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      name: { type: Sequelize.STRING(150), allowNull: false },
      slug: { type: Sequelize.STRING(170), allowNull: false, unique: true },
      description: { type: Sequelize.TEXT, allowNull: true },
      logo_url: { type: Sequelize.STRING(255), allowNull: true },
      // --- Endereço embutido da loja/atelier (pode ser diferente do endereço do usuário) ---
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
      deleted_at: { type: Sequelize.DATE, allowNull: true },
    });

    await queryInterface.addIndex('stores', ['slug']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('stores');
  },
};
