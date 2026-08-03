const { Router } = require("express");
const authController = require("../controllers/auth.controller");
const validate = require("../middlewares/validate.middleware");
const validators = require("../validators/auth.validator");
const { authLimiter } = require("../config/rateLimiter");

const router = Router();

router.use(authLimiter); // todas as rotas de auth têm rate limit mais severo

router.post("/register", validators.register, validate, authController.register);
router.post("/login", validators.login, validate, authController.login);
router.post("/refresh-token", validators.refreshToken, validate, authController.refreshToken);
router.post("/logout", validators.refreshToken, validate, authController.logout);

module.exports = router;
