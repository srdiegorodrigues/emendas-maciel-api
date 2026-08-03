const { Router } = require("express");
const { body } = require("express-validator");
const contactController = require("../controllers/contact.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const { contactLimiter } = require("../config/rateLimiter");

const router = Router();

const sendValidators = [
  body("name").trim().notEmpty().withMessage("O nome é obrigatório."),
  body("email").trim().isEmail().withMessage("E-mail inválido."),
  body("subject").trim().notEmpty().withMessage("O assunto é obrigatório."),
  body("message").trim().notEmpty().withMessage("A mensagem é obrigatória."),
];

router.post("/", contactLimiter, sendValidators, validate, contactController.send);

router.get("/messages", authenticate, authorize("admin"), contactController.listMessages);
router.patch("/messages/:id/status", authenticate, authorize("admin"), contactController.updateStatus);

module.exports = router;
