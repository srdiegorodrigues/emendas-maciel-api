const slugifyLib = require("slugify");

function slugify(text) {
  return slugifyLib(text, { lower: true, strict: true, locale: "pt" });
}

/**
 * Gera um slug único para um model, anexando um sufixo numérico
 * caso já exista um registro com o mesmo slug.
 *
 * Uso: await ensureUniqueSlug(Product, "Colcha de Retalho")
 */
async function ensureUniqueSlug(model, text, { excludeId, field = "slug" } = {}) {
  const base = slugify(text);
  let candidate = base;
  let suffix = 1;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const where = { [field]: candidate };
    const existing = await model.findOne({ where, paranoid: false });
    if (!existing || existing.id === excludeId) {
      return candidate;
    }
    suffix += 1;
    candidate = `${base}-${suffix}`;
  }
}

module.exports = { slugify, ensureUniqueSlug };
