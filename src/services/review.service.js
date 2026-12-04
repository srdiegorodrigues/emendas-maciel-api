"use strict";

const reviewRepository = require("../repositories/review.repository");
const ApiError = require("../utils/ApiError");

/*
    createReview(): recebe userId, orderItemId
        Verifica se usuário é dono do pedido, se o produto já foi entregue e se
				se usuário já fez a avaliação. 
				Cria a avaliação 
    listReview(): recebe productId 
        Lista todos os reviews endereçados nesse produto.
*/

const reviewService = {
  async createReview(userId, orderItemId, comment = "", rating) {
    const orderItem = await reviewRepository.getOrderItem(orderItemId);

    if (!orderItem) {
      throw new ApiError(404, "Item do pedido não encontrado");
    }

    if (!(orderItem.order.userId === userId)) {
      throw new ApiError(403, "Você não pode avaliar este produto");
    }

    if (!(orderItem.order.status === "delivered")) {
      throw new ApiError(422, "Produto não foi entregue");
    }

    if (!Number.isInteger(rating) || rating > 5 || rating < 1) {
      throw new ApiError(400, "Avaliação inválida");
    }

    const isReviewed = await reviewRepository.isReviewed(orderItemId);
    if (isReviewed) {
      throw new ApiError(409, "Produto já avaliado");
    }

    return await reviewRepository.createReview({
      productId: orderItem.productId,
      userId,
      orderItemId: orderItem.id,
      rating,
      comment,
    });
  },

  async listProductReviews(productId) {
    const productReviews = await reviewRepository.listReviews(productId);
    if (productReviews.length === 0) {
      throw new ApiError(404, "Produto não possui avaliações");
    }
    return productReviews;
  },
};

module.exports = reviewService;
