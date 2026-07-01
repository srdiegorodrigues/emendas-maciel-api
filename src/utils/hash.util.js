'use strict';

const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const env = require('../config/env');

/**
 * Hash de senha de usuário (bcrypt — lento de propósito, ideal para senhas).
 */
async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, env.bcrypt.saltRounds);
}

async function comparePassword(plainPassword, passwordHash) {
  return bcrypt.compare(plainPassword, passwordHash);
}

/**
 * Hash de tokens (refresh token, reset de senha) — usa SHA-256, que é rápido.
 * NUNCA use bcrypt aqui: tokens já são aleatórios e longos, não precisam de
 * salt lento; e precisamos comparar por igualdade direta na query SQL.
 */
function hashToken(rawToken) {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

function generateRawToken(bytes = 40) {
  return crypto.randomBytes(bytes).toString('hex');
}

module.exports = { hashPassword, comparePassword, hashToken, generateRawToken };
