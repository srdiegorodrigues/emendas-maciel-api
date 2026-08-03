"use strict";

const bcrypt = require("bcrypt");

/**
 * Seeder de exemplo. Gere os próximos com:
 *   npx sequelize-cli seed:generate --name demo-categories
 */
module.exports = {
  async up(queryInterface) {
    const passwordHash = await bcrypt.hash("12345678", 12);

    await queryInterface.bulkInsert("users", [
      {
        name: "Administrador",
        email: "admin@emendasdemaciel.com.br",
        password_hash: passwordHash,
        role: "admin",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("users", { email: "admin@emendasdemaciel.com.br" });
  },
};
