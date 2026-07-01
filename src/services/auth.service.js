'use strict';

const userRepository = require('../repositories/user.repository');
const refreshTokenRepository = require('../repositories/refreshToken.repository');
const { hashPassword, comparePassword, hashToken, generateRawToken } = require('../utils/hash.util');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt.util');
const ApiError = require('../utils/ApiError');

/**
 * Camada de regra de negócio. Os controllers chamam estes métodos e
 * NUNCA falam diretamente com os models/repositories.
 */
const authService = {
  async register({ name, email, password, phone }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new ApiError(409, 'Já existe uma conta com este e-mail');
    }

    const passwordHash = await hashPassword(password);
    const user = await userRepository.create({
      name,
      email,
      phone,
      passwordHash,
      role: 'customer', // cadastro público sempre entra como customer.
      // Promoção para "artisan" acontece em POST /stores (ver README).
    });

    return user;
  },

  async login({ email, password }, meta = {}) {
    const user = await userRepository.findByEmail(email, { withPassword: true });
    if (!user || !user.isActive) {
      throw new ApiError(401, 'E-mail ou senha inválidos');
    }

    const validPassword = await comparePassword(password, user.passwordHash);
    if (!validPassword) {
      throw new ApiError(401, 'E-mail ou senha inválidos');
    }

    return this._issueTokens(user, meta);
  },

  async refresh(rawRefreshToken, meta = {}) {
    if (!rawRefreshToken) {
      throw new ApiError(401, 'Refresh token não informado');
    }

    let payload;
    try {
      payload = verifyRefreshToken(rawRefreshToken);
    } catch (err) {
      throw new ApiError(401, 'Refresh token inválido ou expirado');
    }

    const tokenHash = hashToken(rawRefreshToken);
    const storedToken = await refreshTokenRepository.findByTokenHash(tokenHash);

    if (!storedToken || storedToken.revoked) {
      // Reuso de um token já revogado é sinal de possível roubo de token.
      throw new ApiError(401, 'Refresh token inválido ou já utilizado');
    }

    const user = await userRepository.findById(payload.sub);
    if (!user || !user.isActive) {
      throw new ApiError(401, 'Usuário não encontrado ou inativo');
    }

    // Rotação: revoga o token antigo e emite um novo par de tokens.
    const newTokens = await this._issueTokens(user, meta);
    await refreshTokenRepository.revoke(storedToken, hashToken(newTokens.refreshToken));

    return newTokens;
  },

  async logout(rawRefreshToken) {
    if (!rawRefreshToken) return;
    const tokenHash = hashToken(rawRefreshToken);
    const storedToken = await refreshTokenRepository.findByTokenHash(tokenHash);
    if (storedToken) {
      await refreshTokenRepository.revoke(storedToken);
    }
  },

  async _issueTokens(user, meta) {
    const accessToken = signAccessToken({ sub: user.id, role: user.role });
    const refreshToken = signRefreshToken({ sub: user.id });

    await refreshTokenRepository.create({
      userId: user.id,
      tokenHash: hashToken(refreshToken),
      userAgent: meta.userAgent || null,
      ipAddress: meta.ipAddress || null,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
    });

    return {
      accessToken,
      refreshToken,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  },
};

module.exports = authService;
