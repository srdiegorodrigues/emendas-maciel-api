const env = require("./env");

const corsOptions = {
  origin(origin, callback) {
    // Permite ferramentas sem origin (Postman, curl) e origens da whitelist
    if (!origin || env.cors.whitelist.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Origem não permitida pelo CORS: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization", "x-session-id"],
};

module.exports = corsOptions;
