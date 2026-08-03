'use strict';

const { body } = require('express-validator');

const createProductRules = [
  body('name').trim().notEmpty().withMessage('Nome é obrigatório').isLength({ max: 150 }).withMessage('Nome deve ter no máximo 150 caracteres'),
  body('description').optional().isString().withMessage('Descrição inválida'),
  body('price').notEmpty().withMessage('Preço é obrigatório').isDecimal({ decimal_digits: '0,2' }).withMessage('Preço inválido'),
  body('stockQuantity').optional().isInt({ min: 0 }).withMessage('Quantidade em estoque inválida').toInt(),
  body('material').optional().isString().isLength({ max: 150 }).withMessage('Material deve ter no máximo 150 caracteres'),
  body('isHandmade').optional().isBoolean().withMessage('isHandmade deve ser booleano').toBoolean(),
  body('status').optional().isIn(['draft', 'published', 'archived']).withMessage('Status inválido'),
  body('categories').optional().isArray().withMessage('Categorias deve ser um array'),
  body('categories.*').optional().isUUID(4).withMessage('Categoria inválida'),
];

const updateProductRules = [
  body('name').optional().trim().notEmpty().withMessage('Nome é obrigatório').isLength({ max: 150 }).withMessage('Nome deve ter no máximo 150 caracteres'),
  body('description').optional().isString().withMessage('Descrição inválida'),
  body('price').optional().isDecimal({ decimal_digits: '0,2' }).withMessage('Preço inválido'),
  body('stockQuantity').optional().isInt({ min: 0 }).withMessage('Quantidade em estoque inválida').toInt(),
  body('material').optional().isString().isLength({ max: 150 }).withMessage('Material deve ter no máximo 150 caracteres'),
  body('isHandmade').optional().isBoolean().withMessage('isHandmade deve ser booleano').toBoolean(),
  body('status').optional().isIn(['draft', 'published', 'archived']).withMessage('Status inválido'),
  body('categories').optional().isArray().withMessage('Categorias deve ser um array'),
  body('categories.*').optional().isUUID(4).withMessage('Categoria inválida'),
];

module.exports = { createProductRules, updateProductRules };
