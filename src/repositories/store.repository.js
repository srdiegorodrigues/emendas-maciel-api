const { Store } = require("../models");

const storeRepository = {
  findAllActive({ limit, offset, district, segment }) {
    const where = { isActive: true };
    if (district) where.district = district;
    if (segment) where.segment = segment;

    return Store.findAndCountAll({
      where,
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });
  },
  findBySlug(slug) {
    return Store.findOne({ where: { slug } });
  },
  findById(id) {
    return Store.findByPk(id);
  },
  findByUserId(userId) {
    return Store.findOne({ where: { userId } });
  },
  create(data) {
    return Store.create(data);
  },
  update(store, data) {
    return store.update(data);
  },
  softDelete(store) {
    return store.destroy();
  },
};

module.exports = storeRepository;
