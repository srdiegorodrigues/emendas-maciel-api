const { Router } = require("express");
const orderController = require("../controllers/order.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");

const router = Router();

router.use(authenticate);

router.post("/", orderController.createFromCart);
router.get("/my", orderController.listMyOrders);
router.get("/store/:storeId", authorize("artisan", "admin"), orderController.listByStore);
router.get("/", authorize("admin"), orderController.listAll);
router.get("/:id", orderController.getOrder);
router.patch("/:id/status", authorize("artisan", "admin"), orderController.updateStatus);

module.exports = router;
