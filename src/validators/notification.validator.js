const { param, validationResult } = require("express-validator");

exports.validateRead = [
  param("id")
    /*LEMBRAR DE ALTERAR
           Se utilizar UUID:
           .isUUID()

           Mongo:
           .isMongoId()
           Inteiro:
        */
    .isInt()
    .withMessage("ID inválido."),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }
    next();
  },
];
