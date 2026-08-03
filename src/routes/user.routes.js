'use strict';

const express = require('express');
const router = express.Router();

// Controller
const usersController = require('../controllers/users.controller');

// Middlewares
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/rbac.middleware');
const validate = require('../middlewares/validate.middleware');

// Validators
const {
    updateProfileRules,
    listUsersRules,
    userIdRules,
    updateStatusRules,
} = require('../validators/users.validator');


 //Usuário autenticado


//   GET /users/me
//   Retorna o perfil do usuário autenticado.
 
router.get(
    '/me',
    authenticate,
    usersController.getMe
);


//  PATCH /users/me
//  Atualiza o perfil do usuário autenticado.
 
router.patch(
    '/me',
    authenticate,
    updateProfileRules,
    validate,
    usersController.updateProfile
);


//  DELETE /users/me
//  Remove (soft delete) a própria conta.

router.delete(
    '/me',
    authenticate,
    usersController.deleteMyAccount
);


//  Administração
 

//  GET /users
//  Lista usuários.
 
router.get(
    '/',
    authenticate,
    authorize('admin'),
    listUsersRules,
    validate,
    usersController.listUsers
);


//  GET /users/:id
//  Busca um usuário pelo ID.
 
router.get(
    '/:id',
    authenticate,
    authorize('admin'),
    userIdRules,
    validate,
    usersController.getUserById
);


//  PATCH /users/:id/status
//  Ativa ou desativa um usuário.
 
router.patch(
    '/:id/status',
    authenticate,
    authorize('admin'),
    userIdRules,
    updateStatusRules,
    validate,
    usersController.updateStatus
);

module.exports = router;