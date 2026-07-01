#!/usr/bin/env node
'use strict';

/**
 * Gera valores aleatórios fortes para usar como JWT_ACCESS_SECRET e
 * JWT_REFRESH_SECRET no arquivo .env.
 *
 * Uso:
 *   npm run generate:secret
 *
 * Copie os dois valores impressos para o seu .env. Gere um valor
 * diferente para cada ambiente (dev, staging, produção).
 */
const crypto = require('crypto');

function generate(bytes = 64) {
  return crypto.randomBytes(bytes).toString('hex');
}

console.log('JWT_ACCESS_SECRET=' + generate());
console.log('JWT_REFRESH_SECRET=' + generate());
