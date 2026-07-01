'use strict';

const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function makeStorage(subfolder) {
  return multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(process.cwd(), env.upload.dir, subfolder));
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${uuidv4()}${ext}`);
    },
  });
}

function fileFilter(req, file, cb) {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(new ApiError(400, 'Tipo de arquivo não permitido. Envie JPEG, PNG ou WebP.'));
  }
  return cb(null, true);
}

function createUploader(subfolder) {
  return multer({
    storage: makeStorage(subfolder),
    fileFilter,
    limits: { fileSize: env.upload.maxFileSizeMb * 1024 * 1024 },
  });
}

// Exemplos prontos de uso:
//   uploadProductImage.single('image')  -> src/routes/product.routes.js
//   uploadPostCover.single('cover')     -> src/routes/post.routes.js
module.exports = {
  uploadProductImage: createUploader('products'),
  uploadPostCover: createUploader('posts'),
};
