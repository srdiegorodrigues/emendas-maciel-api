const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { User } = require("../models");

const UPDATABLE = [
  "name", "phone", "mobilePhone", "avatarUrl",
  "postalCode", "street", "houseNumber", "complement",
  "neighborhood", "city", "state", "country",
];

const userController = {
  me: catchAsync(async (req, res) => {
    const user = await User.findByPk(req.user.id);
    if (!user) throw ApiError.notFound("Usuário não encontrado.");
    return ApiResponse.ok(res, user);
  }),

  updateMe: catchAsync(async (req, res) => {
    const user = await User.findByPk(req.user.id);
    if (!user) throw ApiError.notFound("Usuário não encontrado.");

    // role nunca é atualizado por aqui — promoção a artisan ocorre via POST /stores
    const data = Object.fromEntries(
      UPDATABLE.filter((k) => req.body[k] !== undefined).map((k) => [k, req.body[k]])
    );

    await user.update(data);
    return ApiResponse.ok(res, user);
  }),

  deleteMe: catchAsync(async (req, res) => {
    const user = await User.findByPk(req.user.id);
    if (!user) throw ApiError.notFound("Usuário não encontrado.");
    await user.destroy(); // soft delete
    return ApiResponse.noContent(res);
  }),
};

module.exports = userController;
