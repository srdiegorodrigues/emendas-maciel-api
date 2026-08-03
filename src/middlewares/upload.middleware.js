const multer = require("multer");
const { upload, MAX_FILES } = require("../config/multer");
const { uploadPostCover: uploadPostCoverMulter } = require("../config/multerPosts");
const { uploadStoreLogo: uploadStoreLogoMulter, uploadStoreBanner: uploadStoreBannerMulter } = require("../config/multerStores");
const ApiError = require("../utils/ApiError");

/**
 * Wraps o handler do Multer para converter seus erros proprietários
 * (MulterError) no formato ApiError padronizado da API, antes de
 * chegar ao middleware de erro central.
 *
 * Uso nas rotas:
 *   router.post("/:id/images", authenticate, authorize(...), uploadImages, controller.uploadImages)
 */
function uploadImages(req, res, next) {
  const handler = upload.array("images", MAX_FILES);

  handler(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      switch (err.code) {
        case "LIMIT_FILE_SIZE":
          return next(new ApiError(400, "FILE_TOO_LARGE", "Arquivo muito grande. Tamanho máximo: 5 MB."));
        case "LIMIT_FILE_COUNT":
          return next(new ApiError(400, "TOO_MANY_FILES", `Envie no máximo ${MAX_FILES} imagens por vez.`));
        case "LIMIT_UNEXPECTED_FILE":
          return next(new ApiError(400, "UNEXPECTED_FIELD", "Campo de arquivo inesperado. Use o campo 'images'."));
        default:
          return next(new ApiError(400, "UPLOAD_ERROR", err.message));
      }
    }

    // ApiError lançado pelo fileFilter (tipo inválido) ou qualquer outro erro
    return next(err);
  });
}

function singleFileHandler(multerInstance, fieldName, unexpectedFieldMessage) {
  return function (req, res, next) {
    const handler = multerInstance.single(fieldName);

    handler(req, res, (err) => {
      if (!err) return next();

      if (err instanceof multer.MulterError) {
        switch (err.code) {
          case "LIMIT_FILE_SIZE":
            return next(new ApiError(400, "FILE_TOO_LARGE", "Arquivo muito grande. Tamanho máximo: 5 MB."));
          case "LIMIT_UNEXPECTED_FILE":
            return next(new ApiError(400, "UNEXPECTED_FIELD", unexpectedFieldMessage));
          default:
            return next(new ApiError(400, "UPLOAD_ERROR", err.message));
        }
      }

      return next(err);
    });
  };
}

const uploadPostCover = singleFileHandler(uploadPostCoverMulter, "cover", "Campo de arquivo inesperado. Use o campo 'cover'.");
const uploadStoreLogo = singleFileHandler(uploadStoreLogoMulter, "logo", "Campo de arquivo inesperado. Use o campo 'logo'.");
const uploadStoreBanner = singleFileHandler(uploadStoreBannerMulter, "banner", "Campo de arquivo inesperado. Use o campo 'banner'.");

module.exports = { uploadImages, uploadPostCover, uploadStoreLogo, uploadStoreBanner };
