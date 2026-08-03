const { slugify } = require("../../src/utils/slugify");

describe("slugify", () => {
  it("converte texto com acentos e espaços em slug", () => {
    expect(slugify("Colcha de Retalho")).toBe("colcha-de-retalho");
    expect(slugify("Avental Artesão")).toBe("avental-artesao");
  });
});
