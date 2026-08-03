'use strict';

// Importando o Service
const userService = require('../services/users.service');

const userController = {

    // Perfil do usuário autenticado
    async getMe(req, res, next) {
        try {

            const user = await userService.getMe(req.user.id);

            return res.status(200).json({
                success: true,
                data: user,
            });

        } catch (err) {
            return next(err);
        }
    },

    // Atualiza o perfil
    async updateProfile(req, res, next) {
        try {

            const user = await userService.updateProfile(
                req.user.id,
                req.body
            );

            return res.status(200).json({
                success: true,
                data: user,
            });

        } catch (err) {
            return next(err);
        }
    },

    // Lista usuários
    async listUsers(req, res, next) {
        try {

            const result = await userService.listUsers(req.query);

            return res.status(200).json({
                success: true,
                data: result,
            });

        } catch (err) {
            return next(err);
        }
    },

    // Busca usuário por ID
    async getUserById(req, res, next) {
        try {

            const user = await userService.getUserById(req.params.id);

            return res.status(200).json({
                success: true,
                data: user,
            });

        } catch (err) {
            return next(err);
        }
    },

    // Ativa ou desativa usuário
    async updateStatus(req, res, next) {
        try {

            const { id } = req.params;
            const { isActive } = req.body;

            let result;

            if (isActive) {
                result = await userService.activateUser(id);
            } else {
                result = await userService.deactivateUser(id);
            }

            return res.status(200).json({
                success: true,
                data: result,
            });

        } catch (err) {
            return next(err);
        }
    },

    // Soft Delete da própria conta
    async deleteMyAccount(req, res, next) {
        try {

            await userService.deleteMyAccount(req.user.id);

            return res.status(204).send();

        } catch (err) {
            return next(err);
        }
    },

};

module.exports = userController;