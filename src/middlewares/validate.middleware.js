'use strict';

const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

/**
 * Coloque depois das regras do express-validator em qualquer rota:
 *   router.post('/x', minhasRegras, validate, controller.metodo)
 */
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(422, 'Dados inválidos', errors.array()));
  }
  return next();
}

module.exports = validate;
