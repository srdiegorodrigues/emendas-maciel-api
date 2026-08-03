const { Router } = require("express");
const postController = require("../controllers/post.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const { uploadPostCover } = require("../middlewares/upload.middleware");

const router = Router();

router.get("/", postController.list);
router.get("/:slug", postController.getBySlug);

router.post("/", authenticate, authorize("admin", "artisan"), postController.create);
router.put("/:id", authenticate, authorize("admin", "artisan"), postController.update);
router.post(
  "/:id/cover",
  authenticate,
  authorize("admin", "artisan"),
  uploadPostCover, // Multer: lê o arquivo e salva em uploads/posts/:id/
  postController.uploadCover
);
router.patch("/:id/publish", authenticate, authorize("admin"), postController.publish);
router.delete("/:id", authenticate, authorize("admin"), postController.remove);

module.exports = router;
