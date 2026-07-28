'use strict';

const contactRepository = require('../repositories/contact.repository');
const ApiError = require('../utils/ApiError');

const contactService = {
  async create(data) {

      const contact = await contactRepository.create(data);

      return contact;
  },

  async list() {
    return contactRepository.findAll();
  },

  async update(id, data) {
    const contact = await contactRepository.findById(id);

    if (!contact) {
      throw new ApiError(404, 'Contato não encontrado');
    }

    await contactRepository.update(contact, data);

    return contact;
  },

};

module.exports = contactService;