"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("posts", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      author_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      title: { type: Sequelize.STRING(160), allowNull: false },
      slug: { type: Sequelize.STRING(180), allowNull: false, unique: true },
      content: { type: Sequelize.TEXT("long"), allowNull: false },
      excerpt: { type: Sequelize.STRING(280), allowNull: true },
      cover_image_url: { type: Sequelize.STRING(255), allowNull: true },
      status: {
        type: Sequelize.ENUM("draft", "published"),
        allowNull: false,
        defaultValue: "draft",
      },
      published_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      deleted_at: { type: Sequelize.DATE, allowNull: true },
    });

    await queryInterface.addIndex("posts", ["slug"], { name: "idx_posts_slug" });
    await queryInterface.addIndex("posts", ["status", "published_at"], { name: "idx_posts_status_published_at" });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("posts");
  },
};
