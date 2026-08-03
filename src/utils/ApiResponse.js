/**
 * Helpers para padronizar o envelope de resposta de sucesso da API,
 * conforme o contrato definido no Plano de Trabalho.
 */
class ApiResponse {
  static send(res, statusCode, data, meta = undefined) {
    return res.status(statusCode).json({
      success: true,
      data,
      ...(meta ? { meta } : {}),
    });
  }

  static ok(res, data, meta) {
    return ApiResponse.send(res, 200, data, meta);
  }

  static created(res, data) {
    return ApiResponse.send(res, 201, data);
  }

  static noContent(res) {
    return res.status(204).send();
  }
}

module.exports = ApiResponse;
