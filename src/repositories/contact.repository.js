'use strict';

const { ContactMessage } = require('../models');

/**
 * Camada de acesso a dados. Só fala com o Sequelize aqui — nada de
 * regra de negócio (isso fica no service).
 */
const contactRepository = {
  findAll() {
    return ContactMessage.findAll();
  },

  findById(id) {
    return ContactMessage.findByPk(id);
  },

  create(data) {
    return ContactMessage.create(data);
  },

  update(contact, data) {
    return contact.update(data);
  },
};

module.exports = contactRepository;