'use strict';

const { body } = require('express-validator');

const createRules = [
  body('name').trim().notEmpty().withMessage('Nome é obrigatório').isLength({ max: 150 }),
  body('email').trim().isEmail().withMessage('E-mail inválido').normalizeEmail(),
  body('message').trim().notEmpty().withMessage('Mensagem é obrigatória'),
];

module.exports = { createRules };
