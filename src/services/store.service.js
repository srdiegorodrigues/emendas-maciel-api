'use strict';

const slugify = require('slugify');

const storeRepository = require('../repositories/store.repository');
const userRepository = require('../repositories/user.repository');
const { UniqueConstraintError } = require('sequelize');
const ApiError = require('../utils/ApiError');

const storeService = {
  async create(userId, data) {
    try {
      const user = await userRepository.findById(userId);
      if (!user) {
        throw new ApiError(404, 'Usuário não encontrado');
      }

      const existingStore = await storeRepository.findByUserId(userId);
      if (existingStore) {
        throw new ApiError(409, 'Este usuário já possui uma loja');
      }

      const store = await storeRepository.create({ userId,
        ...data,
        slug: slugify(data.name, {
          lower: true,
          strict: true,
          locale: 'pt',
        }),
      });

      if (user.role === 'customer') {
          await userRepository.update(user, { role: 'artisan' });
      }
      return store;
        
    } catch (err) {
        if (err instanceof UniqueConstraintError) {
            throw new ApiError(409, 'Este usuário já possui uma loja');
        }

        throw err;
    }
  },

  async list() {
    return storeRepository.findAll();
  },

  async update(userId, data) {
    const store = await storeRepository.findByUserId(userId);

    if (!store) {
      throw new ApiError(404, 'Loja não encontrada');
    }

    await storeRepository.update(store, data);

    return store;
  },

  async findBySlug(slug) {
    const store = await storeRepository.findBySlug(slug);

    if (!store) {
      throw new ApiError(404, 'Loja não encontrada');
    }

    return store;
  },
};

module.exports = storeService;