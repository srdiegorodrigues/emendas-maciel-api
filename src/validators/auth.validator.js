'use strict';

const { body } = require('express-validator');

const registerRules = [
  body('name').trim().notEmpty().withMessage('Nome é obrigatório').isLength({ max: 150 }),
  body('email').trim().isEmail().withMessage('E-mail inválido').normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('A senha deve ter no mínimo 8 caracteres'),
  body('phone').optional().isLength({ max: 20 }),
];

const loginRules = [
  body('email').trim().isEmail().withMessage('E-mail inválido').normalizeEmail(),
  body('password').notEmpty().withMessage('Senha é obrigatória'),
];

module.exports = { registerRules, loginRules };
