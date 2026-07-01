'use strict';

const authService = require('../services/auth.service');

/**
 * O controller SÓ cuida de: ler req, chamar o service, devolver res.
 * Nenhuma regra de negócio deve aparecer aqui.
 */
const authController = {
  async register(req, res, next) {
    try {
      const { name, email, password, phone } = req.body;
      const user = await authService.register({ name, email, password, phone });
      res.status(201).json({
        success: true,
        data: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const meta = { userAgent: req.headers['user-agent'], ipAddress: req.ip };
      const result = await authService.login(req.body, meta);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },

  async refresh(req, res, next) {
    try {
      const meta = { userAgent: req.headers['user-agent'], ipAddress: req.ip };
      const result = await authService.refresh(req.body.refreshToken, meta);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },

  async logout(req, res, next) {
    try {
      await authService.logout(req.body.refreshToken);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};

module.exports = authController;
