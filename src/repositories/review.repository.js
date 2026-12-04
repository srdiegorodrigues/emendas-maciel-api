"use strict";

const { OrderItem, Order, Review } = require("../models");

const reviewRepository = {
  getOrderItem(orderItemId) {
		return OrderItem.findByPk(orderItemId,{
			include: [{
				model: Order,
				as: 'order',
				attributes: ['status','userId']
			}
			]
		})
	},
	isReviewed(orderItemId) {
		return Review.findOne({
			where: {
				orderItemId
			}
		})
	},
  createReview(data) {
    return Review.create(data);
  },
  listReviews(productId) {
		return Review.findAll({
			where: {
				productId
			}
		})
	},
};

module.exports = reviewRepository;
