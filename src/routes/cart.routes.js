const { Router } = require("express");
const cartController = require("../controllers/cart.controller");
const { optionalAuthenticate } = require("../middlewares/auth.middleware");

const router = Router();

// Carrinho aceita tanto usuário autenticado quanto visitante (header x-session-id)
router.use(optionalAuthenticate);

router.get("/", cartController.getCart);
router.post("/items", cartController.addItem);
router.put("/items/:id", cartController.updateItem);
router.delete("/items/:id", cartController.removeItem);

module.exports = router;
