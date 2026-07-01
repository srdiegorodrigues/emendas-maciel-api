'use strict';

const { RefreshToken } = require('../models');

const refreshTokenRepository = {
  create(data) {
    return RefreshToken.create(data);
  },

  findByTokenHash(tokenHash) {
    return RefreshToken.findOne({ where: { tokenHash } });
  },

  revoke(refreshToken, replacedByTokenHash = null) {
    return refreshToken.update({ revoked: true, replacedByTokenHash });
  },
};

module.exports = refreshTokenRepository;
