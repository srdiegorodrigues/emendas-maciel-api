'use strict';

const storeService = require('../services/store.service');

/**
 * O controller SÓ cuida de: ler req, chamar o service, devolver res.
 * Nenhuma regra de negócio deve aparecer aqui.
 */
const storeController = {
  async create(req, res, next) {
    try {
      const store = await storeService.create(req.user.id, req.body);

      res.status(201).json({
        success: true,
        data: store,
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req, res, next) {
    try {
      const stores = await storeService.list();

      res.status(200).json({
        success: true,
        data: stores,
      });
    } catch (err) {
      next(err);
    }
  },

  async findBySlug(req, res, next) {
    try {
      const store = await storeService.findBySlug(req.params.slug);

      res.status(200).json({
        success: true,
        data: store,
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const store = await storeService.update(
        req.user.id,
        req.body,
      );

      res.status(200).json({
        success: true,
        data: store,
      });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = storeController;
