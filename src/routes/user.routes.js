const { Router } = require("express");
const userController = require("../controllers/user.controller");
const { authenticate } = require("../middlewares/auth.middleware");

const router = Router();

router.use(authenticate);

router.get("/me", userController.me);
router.put("/me", userController.updateMe);
router.delete("/me", userController.deleteMe);

module.exports = router;
