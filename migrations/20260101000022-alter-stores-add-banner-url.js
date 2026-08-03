"use strict";

// Imagem de capa (banner) da loja — logoUrl já existia mas sem forma de
// definir; bannerUrl é novo, usado no topo da página pública da loja.
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("stores", "banner_url", {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("stores", "banner_url");
  },
};
