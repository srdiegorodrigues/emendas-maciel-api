const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const storeService = require("../services/store.service");

const storeController = {
  list: catchAsync(async (req, res) => {
    const { rows, meta } = await storeService.list(req.query);
    return ApiResponse.ok(res, rows, meta);
  }),

  getBySlug: catchAsync(async (req, res) => {
    const store = await storeService.getBySlug(req.params.slug);
    return ApiResponse.ok(res, store);
  }),

  getMine: catchAsync(async (req, res) => {
    const store = await storeService.getMine(req.user.id);
    return ApiResponse.ok(res, store);
  }),

  create: catchAsync(async (req, res) => {
    const store = await storeService.create(req.user.id, req.body);
    return ApiResponse.created(res, store);
  }),

  update: catchAsync(async (req, res) => {
    const store = await storeService.update(req.params.id, req.user, req.body);
    return ApiResponse.ok(res, store);
  }),

  remove: catchAsync(async (req, res) => {
    await storeService.remove(req.params.id, req.user);
    return ApiResponse.noContent(res);
  }),

  uploadLogo: catchAsync(async (req, res) => {
    const store = await storeService.uploadLogo(req.params.id, req.user, req.file);
    return ApiResponse.ok(res, store);
  }),

  uploadBanner: catchAsync(async (req, res) => {
    const store = await storeService.uploadBanner(req.params.id, req.user, req.file);
    return ApiResponse.ok(res, store);
  }),
};

module.exports = storeController;
