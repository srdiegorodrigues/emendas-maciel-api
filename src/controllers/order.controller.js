const { sequelize, Cart, CartItem, Product, Order, OrderItem, Store } = require("../models");
const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { getPagination, buildMeta } = require("../utils/paginator");
const notificationService = require("../services/notification.service");

const orderController = {
  /**
   * Converte o carrinho em pedido.
   *
   * Regras implementadas (equivalente ao ProductStockManagerService do Laravel):
   * 1. Valida se todos os produtos têm estoque suficiente (antes de qualquer escrita).
   * 2. Cria o pedido e os itens em transação.
   * 3. Decrementa stock_quantity de cada produto na mesma transação.
   * 4. Limpa o carrinho.
   * 5. Notifica o dono da loja (equivalente ao StoreReceiveNewOrder do Laravel).
   */
  createFromCart: catchAsync(async (req, res) => {
    const cart = await Cart.findOne({ where: { userId: req.user.id } });
    if (!cart) throw ApiError.badRequest("Carrinho vazio.");

    const items = await CartItem.findAll({
      where: { cartId: cart.id },
      include: [Product],
    });
    if (items.length === 0) throw ApiError.badRequest("Carrinho vazio.");

    // MVP: todos os itens devem pertencer à mesma loja
    const storeIds = new Set(items.map((i) => i.Product.storeId));
    if (storeIds.size > 1) {
      throw ApiError.unprocessable(
        "Nesta versão, um pedido só pode conter produtos de uma única loja."
      );
    }

    // 1 — Validar estoque antes de qualquer escrita
    const outOfStock = items.filter(
      (i) => i.Product.stockQuantity < i.quantity
    );
    if (outOfStock.length > 0) {
      throw ApiError.unprocessable(
        `Estoque insuficiente para: ${outOfStock.map((i) => i.Product.name).join(", ")}.`
      );
    }

    const storeId = [...storeIds][0];

    const order = await sequelize.transaction(async (t) => {
      const subtotal = items.reduce(
        (sum, i) => sum + Number(i.unitPrice) * i.quantity,
        0
      );

      // 2 — Criar pedido
      const newOrder = await Order.create(
        {
          userId: req.user.id,
          storeId,
          status: "pending",
          subtotal,
          total: subtotal,
          shippingAddress: req.body.shippingAddress || null,
          notes: req.body.notes || null,
        },
        { transaction: t }
      );

      // 3 — Criar itens (snapshot de nome e preço)
      await OrderItem.bulkCreate(
        items.map((i) => ({
          orderId:     newOrder.id,
          productId:   i.productId,
          quantity:    i.quantity,
          unitPrice:   i.unitPrice,
          productName: i.Product.name,
        })),
        { transaction: t }
      );

      // 4 — Decrementar estoque (equivalente ao UpdateRemovingItemsInStock do Laravel)
      for (const i of items) {
        await Product.decrement("stock_quantity", {
          by: i.quantity,
          where: { id: i.productId },
          transaction: t,
        });
      }

      // 5 — Limpar carrinho
      await CartItem.destroy({ where: { cartId: cart.id }, transaction: t });

      return newOrder;
    });

    // 6 — Notificar o dono da loja (fora da transação, sem bloquear a resposta)
    try {
      const store = await Store.findByPk(storeId, { attributes: ["userId", "name"] });
      if (store) {
        await notificationService.notifyNewOrder(store.userId, {
          orderId:   order.id,
          storeId,
          storeName: store.name,
          total:     order.total,
        });
      }
    } catch (_) {
      // falha na notificação não deve cancelar o pedido
    }

    return ApiResponse.created(res, order);
  }),

  listMyOrders: catchAsync(async (req, res) => {
    const { page, limit, offset } = getPagination(req.query);
    const { rows, count } = await Order.findAndCountAll({
      where: { userId: req.user.id },
      include: [{ model: OrderItem, as: "items" }],
      limit, offset,
      order: [["createdAt", "DESC"]],
    });
    return ApiResponse.ok(res, rows, buildMeta({ page, limit, total: count }));
  }),

  getOrder: catchAsync(async (req, res) => {
    const order = await Order.findByPk(req.params.id, {
      include: [{ model: OrderItem, as: "items" }],
    });
    if (!order) throw ApiError.notFound("Pedido não encontrado.");

    const isOwner = order.userId === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) throw ApiError.forbidden();

    return ApiResponse.ok(res, order);
  }),

  listByStore: catchAsync(async (req, res) => {
    const { page, limit, offset } = getPagination(req.query);
    const { rows, count } = await Order.findAndCountAll({
      where: { storeId: req.params.storeId },
      include: [{ model: OrderItem, as: "items" }],
      limit, offset,
      order: [["createdAt", "DESC"]],
    });
    return ApiResponse.ok(res, rows, buildMeta({ page, limit, total: count }));
  }),

  listAll: catchAsync(async (req, res) => {
    const { page, limit, offset } = getPagination(req.query);
    const { rows, count } = await Order.findAndCountAll({
      limit, offset,
      order: [["createdAt", "DESC"]],
    });
    return ApiResponse.ok(res, rows, buildMeta({ page, limit, total: count }));
  }),

  /**
   * Atualiza o status do pedido.
   * Se mudar para "cancelled" → devolve estoque (UpdateAddingBackItemsInStock do Laravel).
   */
  updateStatus: catchAsync(async (req, res) => {
    const order = await Order.findByPk(req.params.id, {
      include: [{ model: OrderItem, as: "items" }],
    });
    if (!order) throw ApiError.notFound("Pedido não encontrado.");

    const previousStatus = order.status;
    const newStatus = req.body.status;

    await sequelize.transaction(async (t) => {
      await order.update({ status: newStatus }, { transaction: t });

      // Devolver estoque ao cancelar (equivalente ao UpdateAddingBackItemsInStock do Laravel)
      if (newStatus === "cancelled" && previousStatus !== "cancelled") {
        for (const item of order.items) {
          await Product.increment("stock_quantity", {
            by: item.quantity,
            where: { id: item.productId },
            transaction: t,
          });
        }
      }
    });

    return ApiResponse.ok(res, order);
  }),
};

module.exports = orderController;
