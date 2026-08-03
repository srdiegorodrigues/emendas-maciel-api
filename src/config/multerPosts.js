const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const env = require("./env");
const ApiError = require("../utils/ApiError");

// Upload de imagem de capa de post — um único arquivo por vez, mesmas
// regras de tamanho/tipo do upload de produtos (ver config/multer.js).
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    // uploads/posts/<post_id>/
    const dest = path.join(env.upload.dir, "posts", String(req.params.id));
    ensureDir(dest);
    cb(null, dest);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uuidv4()}${ext}`);
  },
});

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

const uploadPostCover = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE_BYTES, files: 1 },
});

module.exports = { uploadPostCover };
