"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("tags", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(60), allowNull: false, unique: true },
      slug: { type: Sequelize.STRING(80), allowNull: false, unique: true },
    });

    await queryInterface.addIndex("tags", ["slug"], { name: "idx_tags_slug" });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("tags");
  },
};
