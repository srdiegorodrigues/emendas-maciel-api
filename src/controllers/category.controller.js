'use strict';

const categoryService = require('../services/category.service');

/**
 * O controller SÓ cuida de: ler req, chamar o service, devolver res.
 * Nenhuma regra de negócio deve aparecer aqui.
 */
const categoryController = {
  async create(req, res, next) {
    try {
      const category = await categoryService.create(req.body);

      res.status(201).json({
        success: true,
        data: category,
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req, res, next) {
    try {
      const category = await categoryService.list();

      res.status(200).json({
        success: true,
        data: category,
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const category = await categoryService.update(
        req.params.id,
        req.body,
      );

      res.status(200).json({
        success: true,
        data: category,
      });
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const category = await categoryService.delete(req.params.id);

      res.status(200).json({
        success: true,
        data: category,
      });
    } catch (err) {
      next(err);
    }
  },

};

module.exports = categoryController;