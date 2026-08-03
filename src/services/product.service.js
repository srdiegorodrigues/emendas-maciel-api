const fs = require("fs");
const path = require("path");
const ApiError = require("../utils/ApiError");
const productRepository = require("../repositories/product.repository");
const storeRepository = require("../repositories/store.repository");
const { ensureUniqueSlug } = require("../utils/slugify");
const { getPagination, buildMeta } = require("../utils/paginator");
const { Product, ProductImage, Category } = require("../models");
const env = require("../config/env");

const productService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const { rows, count } = await productRepository.findAndCountAll({
      limit, offset,
      categoryId: query.category,
      storeId:    query.store,
      search:     query.search,
    });
    return { rows, meta: buildMeta({ page, limit, total: count }) };
  },

  async getBySlug(slug) {
    const product = await productRepository.findBySlug(slug);
    if (!product) throw ApiError.notFound("Produto não encontrado.");
    return product;
  },

  async assertCanManageStore(storeId, requester) {
    const store = await storeRepository.findById(storeId);
    if (!store) throw ApiError.notFound("Loja não encontrada.");
    if (store.userId !== requester.id && requester.role !== "admin") {
      throw ApiError.forbidden("Você não tem permissão para gerenciar produtos desta loja.");
    }
    return store;
  },

  async create(requester, data) {
    const { categoryIds = [], ...productData } = data;
    await this.assertCanManageStore(productData.storeId, requester);
    const slug = await ensureUniqueSlug(Product, productData.name);
    const product = await productRepository.create({ ...productData, slug });

    // Sincroniza categorias (N:M)
    if (categoryIds.length > 0) {
      const categories = await Category.findAll({ where: { id: categoryIds } });
      await product.setCategories(categories);
    }

    return productRepository.findById(product.id);
  },

  async update(productId, requester, data) {
    const { categoryIds, ...productData } = data;
    const product = await productRepository.findById(productId);
    if (!product) throw ApiError.notFound("Produto não encontrado.");
    await this.assertCanManageStore(product.storeId, requester);

    if (productData.name && productData.name !== product.name) {
      productData.slug = await ensureUniqueSlug(Product, productData.name, { excludeId: product.id });
    }

    await productRepository.update(product, productData);

    // Atualiza categorias se informadas
    if (categoryIds !== undefined) {
      const categories = await Category.findAll({ where: { id: categoryIds } });
      await product.setCategories(categories);
    }

    return productRepository.findById(product.id);
  },

  async remove(productId, requester) {
    const product = await productRepository.findById(productId);
    if (!product) throw ApiError.notFound("Produto não encontrado.");
    await this.assertCanManageStore(product.storeId, requester);
    await productRepository.softDelete(product);
  },

  // ---------- Imagens ----------

  async uploadImages(productId, requester, files, body) {
    if (!files || files.length === 0) throw ApiError.badRequest("Nenhuma imagem foi enviada.");

    const product = await productRepository.findById(productId);
    if (!product) throw ApiError.notFound("Produto não encontrado.");
    await this.assertCanManageStore(product.storeId, requester);

    const lastImage = await ProductImage.findOne({
      where: { productId },
      order: [["position", "DESC"]],
    });
    let nextPosition = lastImage ? lastImage.position + 1 : 0;

    const alreadyHasPrimary = await ProductImage.findOne({ where: { productId, isPrimary: true } });
    const primaryIndex = body.primaryIndex !== undefined ? Number(body.primaryIndex) : null;
    const baseUrl = `/${env.upload.dir}/products/${productId}`;

    const records = files.map((file, index) => ({
      productId,
      url: `${baseUrl}/${file.filename}`,
      altText: body.altText || product.name,
      position: nextPosition + index,
      isPrimary:
        primaryIndex !== null
          ? index === primaryIndex
          : !alreadyHasPrimary && index === 0,
    }));

    if (records.some((r) => r.isPrimary)) {
      await ProductImage.update({ isPrimary: false }, { where: { productId } });
    }

    return ProductImage.bulkCreate(records);
  },

  async deleteImage(productId, imageId, requester) {
    const product = await productRepository.findById(productId);
    if (!product) throw ApiError.notFound("Produto não encontrado.");
    await this.assertCanManageStore(product.storeId, requester);

    const image = await ProductImage.findOne({ where: { id: imageId, productId } });
    if (!image) throw ApiError.notFound("Imagem não encontrada neste produto.");

    const wasPrimary = image.isPrimary;
    const filePath = path.join(process.cwd(), image.url);
    fs.rm(filePath, { force: true }, () => {});
    await image.destroy();

    if (wasPrimary) {
      const next = await ProductImage.findOne({ where: { productId }, order: [["position", "ASC"]] });
      if (next) await next.update({ isPrimary: true });
    }
  },

  async reorderImages(productId, requester, orderedIds) {
    const product = await productRepository.findById(productId);
    if (!product) throw ApiError.notFound("Produto não encontrado.");
    await this.assertCanManageStore(product.storeId, requester);
    await Promise.all(
      orderedIds.map((id, index) => ProductImage.update({ position: index }, { where: { id, productId } }))
    );
  },

  async setPrimaryImage(productId, imageId, requester) {
    const product = await productRepository.findById(productId);
    if (!product) throw ApiError.notFound("Produto não encontrado.");
    await this.assertCanManageStore(product.storeId, requester);

    const image = await ProductImage.findOne({ where: { id: imageId, productId } });
    if (!image) throw ApiError.notFound("Imagem não encontrada neste produto.");

    await ProductImage.update({ isPrimary: false }, { where: { productId } });
    await image.update({ isPrimary: true });
    return image;
  },
};

module.exports = productService;
