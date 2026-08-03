const { Router } = require("express");

const authRoutes         = require("./auth.routes");
const userRoutes         = require("./user.routes");
const storeRoutes        = require("./store.routes");
const productRoutes      = require("./product.routes");
const categoryRoutes     = require("./category.routes");
const cartRoutes         = require("./cart.routes");
const orderRoutes        = require("./order.routes");
const notificationRoutes = require("./notification.routes");
const postRoutes         = require("./post.routes");
const contactRoutes      = require("./contact.routes");
const districtRoutes     = require("./district.routes");

const router = Router();

router.get("/health", (req, res) =>
  res.json({ success: true, data: { status: "ok" } })
);

router.use("/auth",          authRoutes);
router.use("/users",         userRoutes);
router.use("/stores",        storeRoutes);
router.use("/products",      productRoutes);
router.use("/categories",    categoryRoutes);
router.use("/cart",          cartRoutes);
router.use("/orders",        orderRoutes);
router.use("/notifications", notificationRoutes);
router.use("/posts",         postRoutes);
router.use("/contact",       contactRoutes);
router.use("/districts",     districtRoutes);

module.exports = router;
