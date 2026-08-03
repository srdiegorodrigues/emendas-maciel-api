const { Router } = require("express");
const productController = require("../controllers/product.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const { uploadImages } = require("../middlewares/upload.middleware");
const { body } = require("express-validator");
const validate = require("../middlewares/validate.middleware");

const router = Router();

// ---------- Catálogo (público) ----------
router.get("/", productController.list);
router.get("/:slug", productController.getBySlug);

// ---------- CRUD de produto ----------
router.post("/", authenticate, authorize("artisan", "admin"), productController.create);
router.put("/:id", authenticate, authorize("artisan", "admin"), productController.update);
router.delete("/:id", authenticate, authorize("artisan", "admin"), productController.remove);

// ---------- Imagens do produto ----------
// POST   /products/:id/images          → envia 1 a 10 imagens (multipart/form-data, campo "images")
// DELETE /products/:id/images/:imageId → remove uma imagem específica
// PATCH  /products/:id/images/reorder  → reordena as imagens ({ orderedIds: [3, 1, 2] })
// PATCH  /products/:id/images/:imageId/primary → define a imagem primária

router.post(
  "/:id/images",
  authenticate,
  authorize("artisan", "admin"),
  uploadImages,       // Multer: lê os arquivos e salva em uploads/products/:id/
  productController.uploadImages
);

router.delete(
  "/:id/images/:imageId",
  authenticate,
  authorize("artisan", "admin"),
  productController.deleteImage
);

router.patch(
  "/:id/images/reorder",
  authenticate,
  authorize("artisan", "admin"),
  [body("orderedIds").isArray({ min: 1 }).withMessage("orderedIds deve ser um array com ao menos 1 item.")],
  validate,
  productController.reorderImages
);

router.patch(
  "/:id/images/:imageId/primary",
  authenticate,
  authorize("artisan", "admin"),
  productController.setPrimaryImage
);

module.exports = router;
