'use strict';

const { body } = require('express-validator');

const updateRules = [
  body('name').optional().trim().notEmpty().withMessage('Nome é obrigatório').isLength({ max: 150 }),
  body('email').optional().trim().isEmail().withMessage('E-mail inválido').normalizeEmail(),
  body('password').optional()
    .isLength({ min: 8 })
    .withMessage('A senha deve ter no mínimo 8 caracteres'),
  body('phone').optional().isLength({ max: 20 }),
];

module.exports = { updateRules };