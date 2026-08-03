const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const env = require("./env");
const ApiError = require("../utils/ApiError");

// Upload de logo/capa (banner) da loja — um arquivo por vez cada,
// mesmas regras de tamanho/tipo do upload de produtos e posts.
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function fileFilter(req, file, cb) {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new ApiError(
        400,
        "INVALID_FILE_TYPE",
        `Tipo de arquivo não permitido: ${file.mimetype}. Use JPEG, PNG ou WebP.`
      )
    );
  }
}

function makeStoreUpload(subfolder) {
  const storage = multer.diskStorage({
    destination(req, file, cb) {
      // uploads/stores/<store_id>/logo|banner/
      const dest = path.join(env.upload.dir, "stores", String(req.params.id), subfolder);
      ensureDir(dest);
      cb(null, dest);
    },
    filename(req, file, cb) {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${uuidv4()}${ext}`);
    },
  });

  return multer({ storage, fileFilter, limits: { fileSize: MAX_SIZE_BYTES, files: 1 } });
}

const uploadStoreLogo = makeStoreUpload("logo");
const uploadStoreBanner = makeStoreUpload("banner");

module.exports = { uploadStoreLogo, uploadStoreBanner };
