const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const authService = require("../services/auth.service");

function requestMeta(req) {
  return { ip: req.ip, userAgent: req.headers["user-agent"] };
}

const authController = {
  register: catchAsync(async (req, res) => {
    const user = await authService.register(req.body);
    return ApiResponse.created(res, { user });
  }),

  login: catchAsync(async (req, res) => {
    const { user, accessToken, refreshToken } = await authService.login(req.body, requestMeta(req));
    return ApiResponse.ok(res, { user, accessToken, refreshToken });
  }),

  refreshToken: catchAsync(async (req, res) => {
    const tokens = await authService.refresh(req.body.refreshToken, requestMeta(req));
    return ApiResponse.ok(res, tokens);
  }),

  logout: catchAsync(async (req, res) => {
    await authService.logout(req.body.refreshToken);
    return ApiResponse.noContent(res);
  }),
};

module.exports = authController;
