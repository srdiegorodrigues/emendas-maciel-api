const { Router } = require("express");
const { body } = require("express-validator");
const districtController = require("../controllers/district.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");

const router = Router();

// ---------- Público ----------
router.get("/", districtController.list);

// ---------- Admin ----------
const nameValidator = [
  body("name").trim().notEmpty().withMessage("O nome do distrito é obrigatório."),
];

router.post(
  "/",
  authenticate,
  authorize("admin"),
  nameValidator,
  validate,
  districtController.create
);

router.put(
  "/:id",
  authenticate,
  authorize("admin"),
  [
    body("name").optional().trim().notEmpty().withMessage("O nome do distrito não pode ficar vazio."),
    body("isActive").optional().isBoolean(),
  ],
  validate,
  districtController.update
);

router.delete("/:id", authenticate, authorize("admin"), districtController.remove);

module.exports = router;
