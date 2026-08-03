const { User } = require("../models");

const userRepository = {
  findByEmail(email) {
    return User.scope("withPassword").findOne({ where: { email } });
  },
  findById(id) {
    return User.findByPk(id);
  },
  create(data) {
    return User.create(data);
  },
  updateRole(id, role) {
    return User.update({ role }, { where: { id } });
  },
};

module.exports = userRepository;
