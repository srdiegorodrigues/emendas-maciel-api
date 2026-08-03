const { Op } = require("sequelize");
const { Product, ProductImage, Store, Category, CategoryProduct } = require("../models");

const include = [
  { model: ProductImage, as: "images" },
  { model: Store, attributes: ["id", "name", "slug"] },
  { model: Category, as: "categories", through: { attributes: [] } },
];

const productRepository = {
  findAndCountAll({ limit, offset, categoryId, storeId, search }) {
    const where = { isActive: true };
    if (storeId) where.storeId = storeId;
    if (search)  where.name = { [Op.like]: `%${search}%` };

    const localInclude = categoryId
      ? [
          { model: ProductImage, as: "images" },
          { model: Store, attributes: ["id", "name", "slug"] },
          {
            model: Category,
            as: "categories",
            through: { attributes: [] },
            where: { id: categoryId },
          },
        ]
      : include;

    return Product.findAndCountAll({
      where,
      include: localInclude,
      limit,
      offset,
      distinct: true,
      order: [["createdAt", "DESC"]],
    });
  },

  findBySlug(slug) {
    return Product.findOne({ where: { slug }, include });
  },

  findById(id) {
    return Product.findByPk(id, { include });
  },

  create(data) {
    return Product.create(data);
  },

  update(product, data) {
    return product.update(data);
  },

  softDelete(product) {
    return product.destroy();
  },
};

module.exports = productRepository;
