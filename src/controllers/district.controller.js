const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { District } = require("../models");
const { ensureUniqueSlug } = require("../utils/slugify");

// Controller simples (sem camada de service dedicada), no mesmo padrão de
// category.controller.js — extraia para district.service.js se a regra de
// negócio crescer.
const districtController = {
  list: catchAsync(async (req, res) => {
    const where = {};
    if (req.query.active === "true") where.isActive = true;

    const districts = await District.findAll({ where, order: [["name", "ASC"]] });
    return ApiResponse.ok(res, districts);
  }),

  create: catchAsync(async (req, res) => {
    const slug = await ensureUniqueSlug(District, req.body.name);
    const district = await District.create({
      name: req.body.name,
      slug,
      isActive: Boolean(req.body.isActive),
    });
    return ApiResponse.created(res, district);
  }),

  update: catchAsync(async (req, res) => {
    const district = await District.findByPk(req.params.id);
    if (!district) throw ApiError.notFound("Distrito não encontrado.");

    if (req.body.name && req.body.name !== district.name) {
      req.body.slug = await ensureUniqueSlug(District, req.body.name, { excludeId: district.id });
    }

    await district.update(req.body);
    return ApiResponse.ok(res, district);
  }),

  remove: catchAsync(async (req, res) => {
    const district = await District.findByPk(req.params.id);
    if (!district) throw ApiError.notFound("Distrito não encontrado.");
    await district.destroy();
    return ApiResponse.noContent(res);
  }),
};

module.exports = districtController;
