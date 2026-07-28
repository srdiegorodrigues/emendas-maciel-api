'use strict';

const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');
const validate = require('../middlewares/validate.middleware');
const categoryController = require('../controllers/category.controller.js');
const { createRules, updateRules} = require('../validators/category.validator.js');


// Criar categoria
router.post('/', authenticate, authorize('admin'), createRules, validate, categoryController.create);

// Listar categorias
router.get('/', categoryController.list);

// Editar uma categoria
router.patch('/:id', authenticate, authorize('admin'), updateRules, validate, categoryController.update);

// Deletar uma categoria
router.delete('/:id', authenticate, authorize('admin'), categoryController.delete);

module.exports = router;
