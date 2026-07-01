'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Tabela pivot N:M — um produto pode ter várias categorias e vice-versa.
    // (Correção aplicada após comparar com o projeto de referência em Laravel.)
    await queryInterface.createTable('product_categories', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      product_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'products', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      category_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'categories', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    await queryInterface.addIndex('product_categories', ['product_id', 'category_id'], {
      unique: true,
      name: 'product_categories_unique_pair',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('product_categories');
  },
};
