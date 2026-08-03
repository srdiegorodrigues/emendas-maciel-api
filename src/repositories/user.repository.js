'use strict';

// Importa o model user 
const { User } = require('../models');

/**
 * Camada de acesso a dados. Só fala com o Sequelize aqui — nada de
 * regra de negócio (isso fica no service).
 */
const userRepository = {
  // Procura um usuario pelo email
  // withPassword define se o passwordHash deve ser retornado
  findByEmail(email, { withPassword = false } = {}) {
    // Se withPassword for true utiliza o scope "withPassword",
    // caso contrário utiliza o scope padrão.
    const scope = withPassword ? User.scope('withPassword') : User;
    // Procura um único usuário cujo e-mail seja igual ao informado
    return scope.findOne({ where: { email } });
  },

  // Busca um usuário pelo ID 
  findById(id) {
    return User.findByPk(id);
  },
  // Cria um novo usuário.
  // Recebe um objeto contendo os dados do usuárioe executa um INSERT na tabela.
  create(data) {
    return User.create(data);
  },
  // Atualiza um usuário existente
  update(user, data) {
    return user.update(data);
  },
  // Lista usuários
  //where Filtros enviados pelo Service
  //page Página atual
  //limit Quantidade de registros por página
  findAll(where = {}, page = 1, limit = 10) {
    return User.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      // Ordena do usuário mais recente para o mais antigo.
      order:[['createdAt', 'DESC']],
    });
  },
  // Remove um usuário.
  destroy(user) {
    return user.destroy();
  },
};

module.exports = userRepository;
