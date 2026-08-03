const ApiError = require("../utils/ApiError");
const storeRepository = require("../repositories/store.repository");
const userRepository = require("../repositories/user.repository");
const { ensureUniqueSlug } = require("../utils/slugify");
const { getPagination, buildMeta } = require("../utils/paginator");
const { Store } = require("../models");
const env = require("../config/env");

const storeService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const { district, segment } = query;
    const { rows, count } = await storeRepository.findAllActive({
      limit,
      offset,
      district,
      segment,
    });
    return { rows, meta: buildMeta({ page, limit, total: count }) };
  },

  async getBySlug(slug) {
    const store = await storeRepository.findBySlug(slug);
    if (!store) throw ApiError.notFound("Loja não encontrada.");
    return store;
  },

  async getMine(userId) {
    const store = await storeRepository.findByUserId(userId);
    if (!store) throw ApiError.notFound("Você ainda não possui uma loja.");
    return store;
  },

  /**
   * Cria a loja do usuário autenticado. Regra de negócio central desta
   * versão: ao criar a primeira loja, o usuário customer é promovido a
   * artisan (dono de loja). MVP: 1 loja por usuário.
   */
  async create(userId, data) {
    const alreadyHasStore = await storeRepository.findByUserId(userId);
    if (alreadyHasStore) {
      throw ApiError.conflict("Este usuário já possui uma loja.");
    }

    const slug = await ensureUniqueSlug(Store, data.name);
    const store = await storeRepository.create({ ...data, slug, userId });

    const user = await userRepository.findById(userId);
    if (user.role === "customer") {
      await userRepository.updateRole(userId, "artisan");
    }

    return store;
  },

  async update(storeId, requester, data) {
    const store = await storeRepository.findById(storeId);
    if (!store) throw ApiError.notFound("Loja não encontrada.");
    this.assertOwnerOrAdmin(store, requester);

    if (data.name && data.name !== store.name) {
      data.slug = await ensureUniqueSlug(Store, data.name, { excludeId: store.id });
    }

    return storeRepository.update(store, data);
  },

  async remove(storeId, requester) {
    const store = await storeRepository.findById(storeId);
    if (!store) throw ApiError.notFound("Loja não encontrada.");
    this.assertOwnerOrAdmin(store, requester);
    await storeRepository.softDelete(store);
  },

  async uploadLogo(storeId, requester, file) {
    if (!file) throw ApiError.badRequest("Nenhuma imagem foi enviada.");
    const store = await storeRepository.findById(storeId);
    if (!store) throw ApiError.notFound("Loja não encontrada.");
    this.assertOwnerOrAdmin(store, requester);

    const logoUrl = `/${env.upload.dir}/stores/${store.id}/logo/${file.filename}`;
    return storeRepository.update(store, { logoUrl });
  },

  async uploadBanner(storeId, requester, file) {
    if (!file) throw ApiError.badRequest("Nenhuma imagem foi enviada.");
    const store = await storeRepository.findById(storeId);
    if (!store) throw ApiError.notFound("Loja não encontrada.");
    this.assertOwnerOrAdmin(store, requester);

    const bannerUrl = `/${env.upload.dir}/stores/${store.id}/banner/${file.filename}`;
    return storeRepository.update(store, { bannerUrl });
  },

  assertOwnerOrAdmin(store, requester) {
    const isOwner = store.userId === requester.id;
    const isAdmin = requester.role === "admin";
    if (!isOwner && !isAdmin) {
      throw ApiError.forbidden("Você não tem permissão para alterar esta loja.");
    }
  },
};

module.exports = storeService;
