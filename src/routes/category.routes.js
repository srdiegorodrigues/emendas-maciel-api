const { Router } = require("express");
const categoryController = require("../controllers/category.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");

const router = Router();

router.get("/", categoryController.list);
router.get("/:slug", categoryController.getBySlug);

router.post("/", authenticate, authorize("admin"), categoryController.create);
router.put("/:id", authenticate, authorize("admin"), categoryController.update);
router.delete("/:id", authenticate, authorize("admin"), categoryController.remove);

module.exports = router;
