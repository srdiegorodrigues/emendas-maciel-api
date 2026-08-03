"use strict";

// Campos usados pelo front-end "Circuito de Feiras / Produtores Ouro Preto"
// para localizar a loja em um distrito (ex.: São Bartolomeu, Maciel) e
// classificá-la em um segmento de atuação (artesanato, alimentação,
// agricultura familiar). Migration nova — nenhuma migration existente foi
// alterada.
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("stores", "district", {
      type: Sequelize.STRING(100),
      allowNull: true,
    });
    await queryInterface.addColumn("stores", "segment", {
      type: Sequelize.STRING(40),
      allowNull: true,
    });
    await queryInterface.addIndex("stores", ["district"], { name: "idx_stores_district" });
    await queryInterface.addIndex("stores", ["segment"], { name: "idx_stores_segment" });
  },

  async down(queryInterface) {
    await queryInterface.removeIndex("stores", "idx_stores_district");
    await queryInterface.removeIndex("stores", "idx_stores_segment");
    await queryInterface.removeColumn("stores", "district");
    await queryInterface.removeColumn("stores", "segment");
  },
};
