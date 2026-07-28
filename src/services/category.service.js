'use strict';

const slugify = require('slugify');

const categoryRepository = require('../repositories/category.repository');
const ApiError = require('../utils/ApiError');

const categoryService = {
  async create(data) {

    const category = await categoryRepository.create({
        ...data,
        slug: slugify(data.name, {
          lower: true,
          strict: true,
          locale: 'pt',
        }),
    });

    return category;

  },

  async list() {
    return categoryRepository.findAll();
  },

  async update(Id, data) {
    const category = await categoryRepository.findById(Id);

    if (!category) {
      throw new ApiError(404, 'Categoria não encontrada');
    }

    await categoryRepository.update(category, data);

    return category;
  },

  async delete(id) {
    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new ApiError(404, 'Categoria não encontrada');
    }

    await categoryRepository.delete(category);

    return category;
  },
};

module.exports = categoryService;