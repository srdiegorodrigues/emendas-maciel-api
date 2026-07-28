'use strict';

const userService = require('../services/user.service');

/**
 * O controller SÓ cuida de: ler req, chamar o service, devolver res.
 * Nenhuma regra de negócio deve aparecer aqui.
 */
const userController = {
  
  async list(req, res, next) {
    try {
      const user = await userService.list(req.user.id);

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (err) {
      next(err);
    }
  },

  async listAll(req, res, next) {
    try {
      const users = await userService.listAll();

      res.status(200).json({
        success: true,
        data: users,
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const user = await userService.update(
        req.user.id,
        req.body,
      );

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (err) {
      next(err);
    }
  },

  async updateAdmin(req, res, next) {
    try {
      const user = await userService.updateAdmin(
        req.params.id,
        req.body,
      );

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = userController;