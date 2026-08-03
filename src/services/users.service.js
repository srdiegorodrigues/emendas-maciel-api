'use strict';

// Importando meu sequelize 
const { Op } = require('sequelize');

// Importando meu userRepository
const userRepository = require('../repositories/user.repository');

// Importando minha ApiError
const ApiError = require('../utils/ApiError');

// Camada de negocio
// Camada de negocio

const userService = {
    // Retorna o usuario autenticado
    async getMe(userID) {
        const user = await userRepository.findById(userID);

        if (!user) {
            // Se o usuario não for autenticado retorne erro
            throw new ApiError(404, 'Usuário não encontrado');
        }

        return user;
    },
    // Atualiza perfil do usuario
    async updateProfile(userID, body) {
        const user = await userRepository.findById(userID);

        if (!user) {
            throw new ApiError(404, 'Usuário não encontrado');
        }
        // Campos que podem ser atualizados
        const updateData = {
            name: body.name,
            phone: body.phone,
            addressStreet: body.addressStreet,
            addressNumber: body.addressNumber,
            addressComplement: body.addressComplement,
            addressNeighborhood: body.addressNeighborhood,
            addressCity: body.addressCity,
            addressState: body.addressState,
            addressZipCode: body.addressZipCode,
        };
        // Remove campos undefined
        Object.keys(updateData).forEach((key) => {
            if(updateData[key] === undefined){
                delete updateData[key];
            }
        });

        return userRepository.update(user, updateData);
    },
    // Lista de administradores
    async listUsers(query) {
        // Pagina atual
        const page = Number(query.page) || 1;

        // Quantidade por pagina
        const limit = Number(query.limit) || 10;

        // Texto pesquisado
        const search = query.search || '';

        // Papel
        const role = query.role;

        // Status (ativo/inativo)
        const isActive = query.isActive;

        // Filtro enviado para o repository
        const where = {};

        // Pesquisa por nome ou email
        if(search) {
            where[Op.or] = [
                {
                    name: {
                        [Op.like]: `%${search}%`,
                    },
                },
                {
                    email: {
                        [Op.like]: `%${search}%`,
                    },
                },
            ];
        }
        // Filtro por papel
        if(role) {
            where.role = role;
        }
        // Filtro por status ativo/inativo
        if(isActive !== undefined) {
            where.isActive = isActive === true || isActive === 'true';
        }
        // Buscando no banco
        const result = await userRepository.findAll(
            where,
            page,
            limit
        );
        // Retorna dados mais paginação
        return{
            // Retorna lista de usuarios
            users: result.rows,

            pagination: {
                total: result.count,
                page,
                limit,
                totalPages: Math.ceil(result.count / limit),
            },
        };
    },
    // Busca usuario pelo id
    async getUserById(id) {
        const user = await userRepository.findById(id);

        if(!user) {
            throw new ApiError(404, 'Usuário não encontrado');
        }

        return user;
    },
    // Ativa um usuário
    async activateUser(id) {
        const user = await userRepository.findById(id);

        if(!user) {
            throw new ApiError(404, 'Usuário não encontrado');
        }

        return userRepository.update(user, { isActive: true });
    },
    // Desativa um usuário
    async deactivateUser(id) {
        const user = await userRepository.findById(id);

        if(!user) {
            throw new ApiError(404, 'Usuário não encontrado');
        }

        return userRepository.update(user, { isActive: false });
    },
    // Soft delete da própria conta
    async deleteMyAccount(userID) {
        const user = await userRepository.findById(userID);

        if(!user) {
            throw new ApiError(404, 'Usuário não encontrado');
        }

        return userRepository.destroy(user);
    },
};

module.exports = userService;