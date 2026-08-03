const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const env = require("../config/env");
const ApiError = require("../utils/ApiError");
const userRepository = require("../repositories/user.repository");
const { RefreshToken } = require("../models");

const SALT_ROUNDS = 12;

function signAccessToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, env.jwt.accessSecret, {
    expiresIn: env.jwt.accessExpiresIn,
  });
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

async function issueRefreshToken(user, meta = {}) {
  const rawToken = crypto.randomBytes(64).toString("hex");
  const expiresAt = new Date(Date.now() + parseExpiry(env.jwt.refreshExpiresIn));

  await RefreshToken.create({
    userId: user.id,
    tokenHash: hashToken(rawToken),
    expiresAt,
    ipAddress: meta.ip,
    userAgent: meta.userAgent,
  });

  return rawToken;
}

function parseExpiry(value) {
  // Suporta formatos simples como "7d", "15m", "1h"
  const match = /^(\d+)([smhd])$/.exec(value);
  if (!match) return 7 * 24 * 60 * 60 * 1000;
  const amount = Number(match[1]);
  const unitMs = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[match[2]];
  return amount * unitMs;
}

const authService = {
  async register({ name, email, password }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw ApiError.conflict("Já existe um usuário cadastrado com este e-mail.");
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await userRepository.create({
      name,
      email,
      passwordHash,
      role: "customer", // papel padrão; promoção a artisan ocorre via POST /stores
    });

    return user;
  },

  async login({ email, password }, meta) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw ApiError.unauthorized("E-mail ou senha inválidos.");
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw ApiError.unauthorized("E-mail ou senha inválidos.");
    }

    const accessToken = signAccessToken(user);
    const refreshToken = await issueRefreshToken(user, meta);

    return { user, accessToken, refreshToken };
  },

  async refresh(rawToken, meta) {
    const tokenHash = hashToken(rawToken);
    const stored = await RefreshToken.findOne({ where: { tokenHash, revoked: false } });

    if (!stored || stored.expiresAt < new Date()) {
      throw ApiError.unauthorized("Refresh token inválido ou expirado.");
    }

    // Rotação: revoga o token atual e emite um novo
    stored.revoked = true;
    await stored.save();

    const user = await userRepository.findById(stored.userId);
    if (!user || !user.isActive) {
      throw ApiError.unauthorized("Usuário inválido.");
    }

    const accessToken = signAccessToken(user);
    const newRefreshToken = await issueRefreshToken(user, meta);

    return { accessToken, refreshToken: newRefreshToken };
  },

  async logout(rawToken) {
    const tokenHash = hashToken(rawToken);
    await RefreshToken.update({ revoked: true }, { where: { tokenHash } });
  },
};

module.exports = authService;
