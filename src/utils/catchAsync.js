/**
 * Envolve um handler assíncrono de rota, encaminhando qualquer erro
 * para o middleware de erro central via next(err).
 */
function catchAsync(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

module.exports = catchAsync;
