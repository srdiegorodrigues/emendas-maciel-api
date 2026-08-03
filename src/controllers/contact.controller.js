const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { ContactMessage } = require("../models");
const { getPagination, buildMeta } = require("../utils/paginator");

// Controller simples (sem camada de service dedicada) — extraia para
// contact.service.js / contact.repository.js se a regra de negócio crescer.
const contactController = {
  send: catchAsync(async (req, res) => {
    const message = await ContactMessage.create({ ...req.body, ipAddress: req.ip });
    return ApiResponse.created(res, message);
  }),

  listMessages: catchAsync(async (req, res) => {
    const { page, limit, offset } = getPagination(req.query);
    const { rows, count } = await ContactMessage.findAndCountAll({
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });
    return ApiResponse.ok(res, rows, buildMeta({ page, limit, total: count }));
  }),

  updateStatus: catchAsync(async (req, res) => {
    const message = await ContactMessage.findByPk(req.params.id);
    if (!message) throw ApiError.notFound("Mensagem não encontrada.");
    await message.update({ status: req.body.status });
    return ApiResponse.ok(res, message);
  }),
};

module.exports = contactController;
