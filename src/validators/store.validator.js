'use strict';

const { body } = require('express-validator');

const createRules = [
  body('name').trim().notEmpty().withMessage('Nome é obrigatório').isLength({ max: 150 }).withMessage('Nome deve ter no máximo 150 caracteres'),
];

const updateRules = [
   body('name').optional().trim().notEmpty().withMessage('Nome é obrigatório').isLength({ max: 150 }).withMessage('Nome deve ter no máximo 150 caracteres'),
];

module.exports = { createRules, updateRules };
