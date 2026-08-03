require("dotenv").config();

function required(name, fallback = undefined) {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  }
  return value;
}

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 3000),
  apiPrefix: process.env.API_PREFIX || "/api/v1",

  db: {
    host: required("DB_HOST", "127.0.0.1"),
    port: Number(process.env.DB_PORT || 3306),
    name: required("DB_NAME", "emendas_maciel"),
    user: required("DB_USER", "root"),
    password: process.env.DB_PASSWORD || "",
  },

  jwt: {
    accessSecret: required("JWT_ACCESS_SECRET"),
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
    refreshSecret: required("JWT_REFRESH_SECRET"),
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  },

  cors: {
    whitelist: (process.env.CORS_ORIGIN_WHITELIST || "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  },

  rateLimit: {
    general: {
      windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000),
      max: Number(process.env.RATE_LIMIT_MAX || 100),
    },
    auth: {
      windowMs: Number(process.env.AUTH_RATE_LIMIT_WINDOW_MS || 900_000),
      max: Number(process.env.AUTH_RATE_LIMIT_MAX || 10),
    },
    contact: {
      windowMs: Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS || 3_600_000),
      max: Number(process.env.CONTACT_RATE_LIMIT_MAX || 5),
    },
  },

  upload: {
    driver: process.env.UPLOAD_DRIVER || "local",
    dir: process.env.UPLOAD_DIR || "uploads",
  },
};

module.exports = env;
