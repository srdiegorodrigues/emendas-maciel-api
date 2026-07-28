'use strict';

const { User } = require('../models');

/**
 * Camada de acesso a dados. Só fala com o Sequelize aqui — nada de
 * regra de negócio (isso fica no service).
 */
const userRepository = {
  findByEmail(email, { withPassword = false } = {}) {
    const scope = withPassword ? User.scope('withPassword') : User;
    return scope.findOne({ where: { email } });
  },

  findById(id) {
    return User.findByPk(id);
  },

  create(data) {
    return User.create(data);
  },

  update(user, data) {
    return user.update(data);
  },

  findAll() {
    return User.findAll();
  },

};

module.exports = userRepository;
