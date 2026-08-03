const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { Post, Tag } = require("../models");
const { ensureUniqueSlug } = require("../utils/slugify");
const { getPagination, buildMeta } = require("../utils/paginator");
const env = require("../config/env");

// Controller simples (sem camada de service dedicada) — extraia para
// post.service.js / post.repository.js se a regra de negócio crescer.
const postController = {
  list: catchAsync(async (req, res) => {
    const { page, limit, offset } = getPagination(req.query);
    const where = {};
    if (req.query.authorId) where.authorId = req.query.authorId;
    if (req.query.status) {
      where.status = req.query.status;
    } else if (!req.query.authorId) {
      // Vitrine pública: sem filtros, mostra só publicados.
      // Com authorId (ex.: "meus posts"), mostra todos os status do autor.
      where.status = "published";
    }

    const { rows, count } = await Post.findAndCountAll({
      where,
      include: [Tag],
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });
    return ApiResponse.ok(res, rows, buildMeta({ page, limit, total: count }));
  }),

  getBySlug: catchAsync(async (req, res) => {
    const post = await Post.findOne({ where: { slug: req.params.slug }, include: [Tag] });
    if (!post) throw ApiError.notFound("Post não encontrado.");
    return ApiResponse.ok(res, post);
  }),

  create: catchAsync(async (req, res) => {
    const slug = await ensureUniqueSlug(Post, req.body.title);
    const post = await Post.create({ ...req.body, slug, authorId: req.user.id });
    return ApiResponse.created(res, post);
  }),

  update: catchAsync(async (req, res) => {
    const post = await Post.findByPk(req.params.id);
    if (!post) throw ApiError.notFound("Post não encontrado.");
    if (post.authorId !== req.user.id && req.user.role !== "admin") {
      throw ApiError.forbidden("Você não tem permissão para editar este post.");
    }
    await post.update(req.body);
    return ApiResponse.ok(res, post);
  }),

  publish: catchAsync(async (req, res) => {
    const post = await Post.findByPk(req.params.id);
    if (!post) throw ApiError.notFound("Post não encontrado.");
    await post.update({ status: "published", publishedAt: new Date() });
    return ApiResponse.ok(res, post);
  }),

  remove: catchAsync(async (req, res) => {
    const post = await Post.findByPk(req.params.id);
    if (!post) throw ApiError.notFound("Post não encontrado.");
    await post.destroy();
    return ApiResponse.noContent(res);
  }),

  uploadCover: catchAsync(async (req, res) => {
    if (!req.file) throw ApiError.badRequest("Nenhuma imagem foi enviada.");

    const post = await Post.findByPk(req.params.id);
    if (!post) throw ApiError.notFound("Post não encontrado.");
    if (post.authorId !== req.user.id && req.user.role !== "admin") {
      throw ApiError.forbidden("Você não tem permissão para editar este post.");
    }

    const coverImageUrl = `/${env.upload.dir}/posts/${post.id}/${req.file.filename}`;
    await post.update({ coverImageUrl });
    return ApiResponse.ok(res, post);
  }),
};

module.exports = postController;
