const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { Cart, CartItem, Product } = require("../models");

// Controller simples (sem camada de service dedicada) — extraia para
// cart.service.js / cart.repository.js se a regra de negócio crescer.

/** Resolve (ou cria) o carrinho do usuário autenticado ou do visitante (session_id). */
async function resolveCart(req) {
  if (req.user) {
    const [cart] = await Cart.findOrCreate({ where: { userId: req.user.id } });
    return cart;
  }

  const sessionId = req.headers["x-session-id"];
  if (!sessionId) {
    throw ApiError.badRequest("Informe o header x-session-id para carrinho de visitante.");
  }
  const [cart] = await Cart.findOrCreate({ where: { sessionId } });
  return cart;
}

const cartController = {
  getCart: catchAsync(async (req, res) => {
    const cart = await resolveCart(req);
    const items = await CartItem.findAll({ where: { cartId: cart.id }, include: [Product] });
    return ApiResponse.ok(res, { cart, items });
  }),

  addItem: catchAsync(async (req, res) => {
    const cart = await resolveCart(req);
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findByPk(productId);
    if (!product || !product.isActive) throw ApiError.notFound("Produto não encontrado.");

    const [item, created] = await CartItem.findOrCreate({
      where: { cartId: cart.id, productId },
      defaults: { quantity, unitPrice: product.price },
    });
    if (!created) {
      item.quantity += quantity;
      await item.save();
    }

    return ApiResponse.created(res, item);
  }),

  updateItem: catchAsync(async (req, res) => {
    const item = await CartItem.findByPk(req.params.id);
    if (!item) throw ApiError.notFound("Item não encontrado no carrinho.");
    await item.update({ quantity: req.body.quantity });
    return ApiResponse.ok(res, item);
  }),

  removeItem: catchAsync(async (req, res) => {
    const item = await CartItem.findByPk(req.params.id);
    if (!item) throw ApiError.notFound("Item não encontrado no carrinho.");
    await item.destroy();
    return ApiResponse.noContent(res);
  }),
};

module.exports = cartController;
