const { body } = require("express-validator");

const ADDRESS_RULES = [
  body("postalCode").optional().isString(),
  body("street").optional().isString(),
  body("houseNumber").optional().isString(),
  body("complement").optional().isString(),
  body("neighborhood").optional().isString(),
  body("city").optional().isString(),
  body("state").optional().isLength({ max: 2 }).withMessage("Use a sigla do estado (ex: MG)."),
  body("country").optional().isString(),
];

// Distrito (ex.: "São Bartolomeu", "Maciel") e segmento de atuação da loja.
// O segmento fica restrito aos valores usados hoje pelo front-end de
// produtores; ajuste esta lista junto com data/siteData.js caso novas
// categorias sejam criadas.
const SEGMENT_VALUES = ["artesanato", "alimentacao", "agricultura-familiar"];

const LOCATION_RULES = [
  body("district").optional().trim().isString().isLength({ max: 100 }),
  body("segment")
    .optional()
    .trim()
    .isIn(SEGMENT_VALUES)
    .withMessage(`segment deve ser um dos valores: ${SEGMENT_VALUES.join(", ")}`),
];

const createStore = [
  body("name").trim().notEmpty().withMessage("O nome da loja é obrigatório."),
  body("description").optional().isString(),
  body("phone").optional().isString(),
  body("mobilePhone").optional().isString(),
  ...ADDRESS_RULES,
  ...LOCATION_RULES,
];

const updateStore = [
  body("name").optional().trim().notEmpty().withMessage("O nome da loja não pode ficar vazio."),
  body("description").optional().isString(),
  body("phone").optional().isString(),
  body("mobilePhone").optional().isString(),
  body("isActive").optional().isBoolean(),
  ...ADDRESS_RULES,
  ...LOCATION_RULES,
];

module.exports = { createStore, updateStore };
