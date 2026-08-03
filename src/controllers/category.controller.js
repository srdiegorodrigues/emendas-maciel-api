const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { Category } = require("../models");
const { ensureUniqueSlug } = require("../utils/slugify");

// Controller simples (sem camada de service dedicada) — extraia para
// category.service.js / category.repository.js se a regra de negócio crescer.
const categoryController = {
  list: catchAsync(async (req, res) => {
    const categories = await Category.findAll({ where: { isActive: true } });
    return ApiResponse.ok(res, categories);
  }),

  getBySlug: catchAsync(async (req, res) => {
    const category = await Category.findOne({ where: { slug: req.params.slug } });
    if (!category) throw ApiError.notFound("Categoria não encontrada.");
    return ApiResponse.ok(res, category);
  }),

  create: catchAsync(async (req, res) => {
    const slug = await ensureUniqueSlug(Category, req.body.name);
    const category = await Category.create({ ...req.body, slug });
    return ApiResponse.created(res, category);
  }),

  update: catchAsync(async (req, res) => {
    const category = await Category.findByPk(req.params.id);
    if (!category) throw ApiError.notFound("Categoria não encontrada.");
    await category.update(req.body);
    return ApiResponse.ok(res, category);
  }),

  remove: catchAsync(async (req, res) => {
    const category = await Category.findByPk(req.params.id);
    if (!category) throw ApiError.notFound("Categoria não encontrada.");
    await category.destroy();
    return ApiResponse.noContent(res);
  }),
};

module.exports = categoryController;
