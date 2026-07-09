'use strict';

const orderService = require("../services/order.service");

const orderController = {
  async createOrderFromCart(req, res, next) {
    try {
			const order = await orderService.createOrder(req.user.id,
				req.body
			);
			res.status(201).json({
				success: true,
				data: { order }
			});
    } catch (err) {
			next(err);
		}
  },

  async listOrders(req, res, next) {
		try {
			const user = { id: req.user.id, role: req.user.role}
			const orders = await orderService.listOrders(user);
			res.status(200).json({
				success: true,
				data: { orders }
			});
    } catch (err) {
			next(err);
		}
	},

  async getOrder(req, res, next) {
		try {
			const { orderId } = req.params
			const order = await orderService.getOrder(req.user.id, req.user.role, orderId);
			res.status(200).json({
				success: true,
				data: { order }
			});
    } catch (err) {
			next(err);
		}
	},

  async updateStatus(req, res, next) {
		try {
			const { orderId }  = req.params
			const { status } = req.body
			console.log(req.user.role)
			const order = await orderService.updateStatus(req.user.id, orderId, status);
			res.status(200).json({
				success: true,
				data: { order }
			});
    } catch (err) {
			next(err);
		}
	},

  async cancelOrder(req, res, next) {
		try {
			const { orderId } = req.params
			const cancelOrder = await orderService.cancelOrder(req.user.id, orderId)
			res.status(204).send();
    } catch (err) {
			next(err);
		}
	},
};

module.exports = orderController;
