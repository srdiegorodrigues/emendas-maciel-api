"use strict";

const { sequelize } = require("../models");
const orderRepository = require("../repositories/order.repository");
const ApiError = require("../utils/ApiError");

/**
 * Gera um número de pedido único baseado na data/hora atual.
 * Formato: PED-AAAAMMDD-HHMMSS-XXX
 *   - PED-20260707-143205-482
 * O sufixo numérico aleatório (000-999) evita colisão caso dois
 * pedidos sejam gerados dentro do mesmo segundo.
 */
function generateOrderNumber() {
  const now = new Date();

  const pad = (n, size = 2) => String(n).padStart(size, "0");

  const datePart = [
    now.getFullYear(),
    pad(now.getMonth() + 1),
    pad(now.getDate()),
  ].join("");

  const timePart = [
    pad(now.getHours()),
    pad(now.getMinutes()),
    pad(now.getSeconds()),
  ].join("");

  const randomSuffix = pad(Math.floor(Math.random() * 1000), 3);

  return `PED${datePart}${timePart}${randomSuffix}`;
}
/*
    CreateOrder 
			Pega o id do usuário e procura user e cart/cartItems.
      Separa os items por loja.
    	Valida regras de negócios e cria pedido com status pending.
			Atualiza stock e stockmovement e para cada item.
			Cria notificação para o vendedor.
			Marca cart como concluido.
		ListOrder
			Pega o id do usuário e procura por todos pedidos 	 
*/
const orderService = {
  async createOrder(userId, data) {
    return sequelize.transaction(async (transaction) => {
      const user = await orderRepository.findUserById(userId, transaction);
      if (!user) {
        throw new ApiError(404, "Usuário não encontrado");
      }

      const cart = await orderRepository.findOpenCartFromUser(
        userId,
        transaction,
      );
      if (!cart || !cart.items || cart.items.length === 0) {
        throw new ApiError(400, "Carrinho vazio");
      }

      const orderByStore = new Map(); // hashMap para armazenar pedido por loja

      for (const item of cart.items) {
        if (!item.product) {
          throw new ApiError(400, "Produto inválido");
        }
        if (item.quantity > item.product.stockQuantity) {
          throw new ApiError(400, "Estoque insuficiente");
        }
        if (item.product.status !== "published") {
          throw new ApiError(
            400,
            `Produto '${item.product.name}' não disponível`,
          );
        }
        if (orderByStore.has(item.product.store.id)) {
          orderByStore.get(item.product.store.id).push(item);
        } else {
          orderByStore.set(item.product.store.id, [item]);
        }
      }

      const createdOrder = [];

      for (const items of orderByStore.values()) {
        const subtotal = items.reduce((acc, e) => {
          return acc + e.unitPriceSnapshot * e.quantity;
        }, 0);
        const shippingCost = 0;

        const total = subtotal + shippingCost;

        const order = await orderRepository.createOrder(
          {
            userId,
            orderNumber: generateOrderNumber(),
            status: "pending",
            subtotal: subtotal,
            shippingCost: shippingCost,
            total: total,
            shippingAddressStreet: data.shippingAddressStreet,
            shippingAddressNumber: data.shippingAddressNumber,
            shippingAddressComplement: data.shippingAddressComplement,
            shippingAddressNeighborhood: data.shippingAddressNeighborhood,
            shippingAddressCity: data.shippingAddressCity,
            shippingAddressState: data.shippingAddressState,
            shippingAddressZipCode: data.shippingAddressZipCode,
            notes: data.notes,
          },
          transaction,
        );

        createdOrder.push(order);

        await orderRepository.createNotification(
          {
            userId: items[0].product.store.userId,
            type: "new_order",
            title: "Novo pedido",
            message: "Você recebeu um novo pedido.",
          },
          transaction,
        );

        for (const item of items) {
          await orderRepository.createOrderItem(
            {
              orderId: order.id,
              productId: item.productId,
              productNameSnapshot: item.product.name,
              unitPriceSnapshot: item.unitPriceSnapshot,
              quantity: item.quantity,
              subtotal: item.unitPriceSnapshot * item.quantity,
            },
            transaction,
          );

          const newStock = item.product.stockQuantity - item.quantity;

          await orderRepository.updateStock(
            item.productId,
            newStock,
            transaction,
          );

          await orderRepository.createStockMovement(
            {
              productId: item.productId,
              orderId: order.id,
              type: "order_decrement",
              quantity: item.quantity,
              balanceAfter: newStock,
            },
            transaction,
          );
        }
      }

      await orderRepository.updateCartStatus(cart.id, transaction);

      return createdOrder;
    });
  },

  async listOrders(user) {
    if (user.role === "customer") {
      return orderRepository.listOrdersCustomer(user.id);
    }
    if (user.role === "artisan") {
      return orderRepository.listOrdersArtisan(user.id);
    }
  },

  async getOrder(userId, role, orderId) {
    const order = await orderRepository.getOrder(orderId);
    if (!order) {
      throw new ApiError(404, "Pedido não encontrado");
    }
    if (role === "customer") {
      if (order.userId === userId) {
        console.log("estou aqui");
        return order;
      }
    }
    if (role === "artisan") {
      const verifyuserId = order.items.some(
        (e) => e.product.store.userId === userId,
      );
      if (verifyuserId) {
        return order;
      }
    }
    throw new ApiError(404, "Pedido não encontrado");
  },

  async updateStatus(userId, orderId, status) {
    return sequelize.transaction(async (transaction) => {
      console.log(userId, orderId, status);
      const order = await orderRepository.getOrder(orderId);
      if (!order) {
        throw new ApiError(404, "Nenhum pedido encontrado");
      }
      console.log(order.items[0].product.store.userId);
      const verifyuserId = order.items.some(
        (e) => e.product.store.userId === userId,
      );
      if (!verifyuserId) {
        throw new ApiError(
          403,
          "Você não tem permissão para alterar este pedido",
        );
      }
      const allowedStatus = ["paid", "shipped", "delivered", "cancelled"];
      if (!allowedStatus.includes(status)) {
        throw new ApiError(400, "Status inválido");
      }
      return orderRepository.updateOrderStatus(orderId, status, transaction);
    });
  },

  async cancelOrder(userId, orderId) {
    return sequelize.transaction(async (transaction) => {
      const user = await orderRepository.findUserById(userId, transaction);
      if (!user) {
        throw new ApiError(404, "Usuário não encontrado");
      }
      const order = await orderRepository.getOrder(orderId, transaction);
      const ownerId = order.items[0].product.store.userId;
      if (!order || ownerId !== userId) {
        throw new ApiError(404, "Nenhum pedido encontrado");
      }
      if (order.status === "cancelled") {
        throw new ApiError(400, "Pedido já está cancelado");
      }
      if (order.status === "shipped") {
        throw new ApiError(400, "Pedido enviado não pode ser cancelado");
      }
      if (order.status === "delivered") {
        throw new ApiError(400, "Pedido entregue não pode ser cancelado.");
      }

      for (const item of order.items) {
        const newStock = item.product.stockQuantity + item.quantity;

        await orderRepository.updateStock(
          item.productId,
          newStock,
          transaction,
        );

        await orderRepository.createStockMovement(
          {
            productId: item.productId,
            orderId: order.id,
            type: "order_cancel_increment",
            quantity: item.quantity,
            balanceAfter: newStock,
          },
          transaction,
        );
      }

      await orderRepository.createNotification(
        {
          userId: ownerId,
          type: "order_cancelled",
          title: "Pedido cancelado",
          message: `O pedido #${order.orderNumber} foi cancelado.`,
        },
        transaction,
      );

      return await orderRepository.updateOrderStatus(
        order.id,
        'cancelled',
        transaction,
      );
    });
  },
};

module.exports = orderService;
