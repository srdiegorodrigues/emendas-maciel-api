const { Router } = require("express");
const storeController = require("../controllers/store.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const validators = require("../validators/store.validator");
const { uploadStoreLogo, uploadStoreBanner } = require("../middlewares/upload.middleware");

const router = Router();

router.get("/", storeController.list);

// Loja do usuário autenticado (precisa vir antes de /:slug para não colidir)
router.get("/me", authenticate, storeController.getMine);

router.get("/:slug", storeController.getBySlug);

// Cria a loja do usuário autenticado (promove customer -> artisan)
router.post("/", authenticate, validators.createStore, validate, storeController.create);

// Atualização/exclusão: dono da loja ou admin (checagem fina no service)
router.put("/:id", authenticate, validators.updateStore, validate, storeController.update);
router.delete("/:id", authenticate, storeController.remove);

// Logo e capa (banner) — dono da loja ou admin
router.post("/:id/logo", authenticate, uploadStoreLogo, storeController.uploadLogo);
router.post("/:id/banner", authenticate, uploadStoreBanner, storeController.uploadBanner);

module.exports = router;
