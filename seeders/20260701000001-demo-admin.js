'use strict';

const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const passwordHash = await bcrypt.hash('Admin@123', 12);
    const now = new Date();

    await queryInterface.bulkInsert('users', [
      {
        id: uuidv4(),
        name: 'Administrador Emendas de Maciel',
        email: 'admin@emendasdemaciel.com.br',
        password_hash: passwordHash,
        role: 'admin',
        is_active: true,
        created_at: now,
        updated_at: now,
      },
    ]);

    // Categorias iniciais, conforme o catálogo descrito no desafio.
    await queryInterface.bulkInsert('categories', [
      { id: uuidv4(), name: 'Colchas de Retalho', slug: 'colchas-de-retalho', created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Bolsas', slug: 'bolsas', created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Aventais', slug: 'aventais', created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Outros Artesanatos', slug: 'outros-artesanatos', created_at: now, updated_at: now },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', { email: 'admin@emendasdemaciel.com.br' });
    await queryInterface.bulkDelete('categories', null, {});
  },
};
