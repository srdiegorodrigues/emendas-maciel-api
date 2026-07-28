'use strict';

const { Category } = require('../models');

/**
 * Camada de acesso a dados. Só fala com o Sequelize aqui — nada de
 * regra de negócio (isso fica no service).
 */
const categoryRepository = {
  findAll() {
    return Category.findAll();
  },

  findById(id) {
    return Category.findByPk(id);
  },

  create(data) {
    return Category.create(data);
  },

  update(category, data) {
    return category.update(data);
  },

  delete(category) {
    return category.destroy();
  },
};

module.exports = categoryRepository;