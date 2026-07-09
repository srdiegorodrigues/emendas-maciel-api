'use strict';

const {
  Order,
  OrderItem,
  Cart,
  CartItem,
  Product,
  Store,
  User,
  StockMovement,
  Notification,
} = require('../models');

const { LOCK } = require('sequelize');

const orderRepository = {

  findUserById(userId, transaction) {
    return User.findByPk(userId, { transaction });
  },

  findOpenCartFromUser(userId, transaction) {
    return Cart.findOne({
      where: {
        userId,
        status: 'open',
      },
      include: [
        {
          model: CartItem,
          as: 'items',
          attributes: ['productId', 'quantity', 'unitPriceSnapshot'],
          include: [
            {
              model: Product,
              as: 'product',
              attributes: ['name', 'stockQuantity', 'status'],
              include: [
                {
                  model: Store,
                  as: 'store',
                  attributes: ['id','userId'],
                },
              ],
            },
          ],
        },
      ],
      transaction,
      lock: transaction.LOCK.UPDATE
    });
  },
  updateCartStatus(cartId, transaction) {
    return Cart.update(
      { status: 'converted' },
      {
        where: { id: cartId },
        transaction,
      },
    );
  },

  createOrder(dataOrder, transaction) {
    return Order.create(dataOrder, { transaction });
  },
  getOrder(orderId) {
    return Order.findByPk(orderId, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          attributes: ['productId', 'quantity'],
          include: [
            {
              model: Product,
              as: 'product',
              attributes: ['stockQuantity'],
              include: [
                {
                  model: Store,
                  as: 'store',
                  attributes: ['userId'],
                },
              ],
            },
          ],
        },
      ],
    });
  },
  listOrdersCustomer(userId) {
    return Order.findAll({
      where: { userId },
    });
  },
  listOrdersArtisan(userId) {
    return Order.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id','name','email']
        },
        {
          model: OrderItem,
          as: 'items',
          required: true,
          include: [
            {
              model: Product,
              as: 'product',
              required: true,
              include: [
                {
                  model: Store,
                  as: 'store',
                  where: { userId },
                  required: true,
                },
                
              ],
            },
          ],
        },
      ],
    });
  },
  updateOrderStatus(orderId, status, transaction) {
    return Order.update(
      { status: status },
      {
        where: { id: orderId },
        transaction,
      },
    );
  },

  createOrderItem(dataOrderItem, transaction) {
    return OrderItem.create(dataOrderItem, { transaction });
  },

  updateStock(productId, newStock, transaction) {
    return Product.update(
      { stockQuantity: newStock },
      {
        where: { id: productId },
        transaction,
      },
    );
  },
  createStockMovement(dataStockMovement, transaction) {
    return StockMovement.create(dataStockMovement, { transaction });
  },

  // Notificações
  createNotification(dataNotification, transaction) {
    return Notification.create(dataNotification, { transaction });
  },
};

module.exports = orderRepository;
