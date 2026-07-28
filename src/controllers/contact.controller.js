'use strict';

const contactService = require('../services/contact.service');

/**
 * O controller SÓ cuida de: ler req, chamar o service, devolver res.
 * Nenhuma regra de negócio deve aparecer aqui.
 */
const contactController = {
  async create(req, res, next) {
    try {
      const contact = await contactService.create(req.body);

      res.status(201).json({
        success: true,
        data: contact,
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req, res, next) {
    try {
      const contacts = await contactService.list();

      res.status(200).json({
        success: true,
        data: contacts,
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const contact = await contactService.update(
        req.params.id,
        req.body,
      );

      res.status(200).json({
        success: true,
        data: contact,
      });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = contactController;