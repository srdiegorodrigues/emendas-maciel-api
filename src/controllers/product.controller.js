const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const productService = require("../services/product.service");

const productController = {
  list: catchAsync(async (req, res) => {
    const { rows, meta } = await productService.list(req.query);
    return ApiResponse.ok(res, rows, meta);
  }),

  getBySlug: catchAsync(async (req, res) => {
    const product = await productService.getBySlug(req.params.slug);
    return ApiResponse.ok(res, product);
  }),

  create: catchAsync(async (req, res) => {
    const product = await productService.create(req.user, req.body);
    return ApiResponse.created(res, product);
  }),

  update: catchAsync(async (req, res) => {
    const product = await productService.update(req.params.id, req.user, req.body);
    return ApiResponse.ok(res, product);
  }),

  remove: catchAsync(async (req, res) => {
    await productService.remove(req.params.id, req.user);
    return ApiResponse.noContent(res);
  }),

  // ---------- Imagens ----------

  uploadImages: catchAsync(async (req, res) => {
    const images = await productService.uploadImages(
      req.params.id,
      req.user,
      req.files,   // populado pelo middleware uploadImages (Multer)
      req.body
    );
    return ApiResponse.created(res, images);
  }),

  deleteImage: catchAsync(async (req, res) => {
    await productService.deleteImage(req.params.id, req.params.imageId, req.user);
    return ApiResponse.noContent(res);
  }),

  reorderImages: catchAsync(async (req, res) => {
    await productService.reorderImages(req.params.id, req.user, req.body.orderedIds);
    return ApiResponse.noContent(res);
  }),

  setPrimaryImage: catchAsync(async (req, res) => {
    const image = await productService.setPrimaryImage(req.params.id, req.params.imageId, req.user);
    return ApiResponse.ok(res, image);
  }),
};

module.exports = productController;
