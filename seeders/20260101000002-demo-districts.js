"use strict";

/**
 * Popula os distritos já conhecidos pelo front-end (mesmos nomes/posições
 * do mapa em src/data/siteData.js). Mantém o comportamento atual: só São
 * Bartolomeu ativo — os demais o admin ativa quando quiser em
 * /admin/distritos.
 */
module.exports = {
  async up(queryInterface) {
    const agora = new Date();

    const distritos = [
      { name: "São Bartolomeu", slug: "sao-bartolomeu", is_active: true },
      { name: "Maciel", slug: "maciel", is_active: false },
      { name: "Amarantina", slug: "amarantina", is_active: false },
      { name: "Antônio Pereira", slug: "antonio-pereira", is_active: false },
      { name: "Glaura", slug: "glaura", is_active: false },
      { name: "Lavras Novas", slug: "lavras-novas", is_active: false },
      { name: "Ouro Preto", slug: "ouro-preto", is_active: false },
      { name: "Rodrigo Silva", slug: "rodrigo-silva", is_active: false },
      { name: "Santa Rita de Ouro Preto", slug: "santa-rita-de-ouro-preto", is_active: false },
      { name: "Santo Antônio do Leite", slug: "santo-antonio-do-leite", is_active: false },
      { name: "Santo Antônio do Salto", slug: "santo-antonio-do-salto", is_active: false },
    ];

    await queryInterface.bulkInsert(
      "districts",
      distritos.map((d) => ({ ...d, created_at: agora, updated_at: agora }))
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("districts", null);
  },
};
