'use strict';

const { body, query, param } = require('express-validator');

const updateProfileRules = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage('Nome inválido'),

  body('phone')
    .optional()
    .isLength({ max: 20 })
    .withMessage('Telefone inválido'),

  body('addressStreet')
    .optional()
    .isLength({ max: 200 }),

  body('addressNumber')
    .optional()
    .isLength({ max: 20 }),

  body('addressComplement')
    .optional()
    .isLength({ max: 100 }),

  body('addressNeighborhood')
    .optional()
    .isLength({ max: 100 }),

  body('addressCity')
    .optional()
    .isLength({ max: 100 }),

  body('addressState')
    .optional()
    .isLength({ min: 2, max: 2 }),

  body('addressZipCode')
    .optional()
    .isLength({ max: 9 }),

  body('role')
    .not()
    .exists()
    .withMessage('Role não pode ser alterada'),

  body('passwordHash')
    .not()
    .exists()
    .withMessage('Senha não pode ser alterada'),

  body('isActive')
    .not()
    .exists()
    .withMessage('Campo protegido'),
];

const listUsersRules = [
  query('page')
    .optional()
    .isInt({ min: 1 }),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }),

  query('search')
    .optional()
    .isString(),

  query('role')
    .optional()
    .isIn(['admin', 'artisan', 'customer']),

  query('isActive')
    .optional()
    .isBoolean()
    .toBoolean(),
];

const updateStatusRules = [
  body('isActive')
    .exists()
    .withMessage('Campo isActive é obrigatório')
    .isBoolean()
    .withMessage('isActive deve ser um booleano')
    .toBoolean(),
];

const userIdRules = [
  param('id')
    .isUUID()
    .withMessage('ID inválido'),
];

module.exports = {
  updateProfileRules,
  listUsersRules,
  userIdRules,
  updateStatusRules,
};