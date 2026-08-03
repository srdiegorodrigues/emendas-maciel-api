const { body } = require("express-validator");

const register = [
  body("name").trim().notEmpty().withMessage("O nome é obrigatório."),
  body("email").trim().isEmail().withMessage("E-mail inválido."),
  body("password").isLength({ min: 8 }).withMessage("A senha deve ter ao menos 8 caracteres."),
];

const login = [
  body("email").trim().isEmail().withMessage("E-mail inválido."),
  body("password").notEmpty().withMessage("A senha é obrigatória."),
];

const refreshToken = [
  body("refreshToken").notEmpty().withMessage("refreshToken é obrigatório."),
];

module.exports = { register, login, refreshToken };
