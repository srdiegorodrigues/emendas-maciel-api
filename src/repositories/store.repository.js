'use strict';

const { Store } = require('../models');

/**
 * Camada de acesso a dados. Só fala com o Sequelize aqui — nada de
 * regra de negócio (isso fica no service).
 */
const storeRepository = {
  findAll() {
    return Store.findAll();
  },

  findByUserId(userId) {
    return Store.findOne({ where: { userId } });
  },

  findBySlug(slug) {
    return Store.findOne({ where: { slug } });
  },

  findById(id) {
    return Store.findByPk(id);
  },

  create(data) {
    return Store.create(data);
  },

  update(store, data) {
    return store.update(data);
  },
};

module.exports = storeRepository;
