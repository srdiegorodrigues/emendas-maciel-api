'use strict';

const userRepository = require('../repositories/user.repository');
const ApiError = require('../utils/ApiError');

const userService = {
  
  async list(id) {
    return userRepository.findById(id);
  },

   async listAll() {
    return userRepository.findAll();
  },

  async update(id, data) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, 'Usuário não encontrado');
    }

    await userRepository.update(user, data);

    return user;
  },

  async updateAdmin(id, data) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, 'Usuário não encontrado');
    }

    await userRepository.update(user, data);

    return user;
  },
};

module.exports = userService;