"use strict";

const reviewService = require("../services/review.service");

const reviewController = {
  async createReview(req, res, next) {
    try {
			const review = await reviewService.createReview(
				req.user.id,
				req.body.orderItemId,
				req.body.comment,
				req.body.rating
			);
			
			res.status(201).json({
				success: true,
				data: { review }
			})
    } catch (err) {
			next(err);
		}
  },

  async listProductReviews(req, res, next) {
    try {
			const reviews = await reviewService.listProductReviews(
				req.params.productId
			);

			res.status(200).json({
				success: true,
				data: { reviews }
			})
    } catch (err) {
			next(err);
		}
  },
};

module.exports = reviewController;