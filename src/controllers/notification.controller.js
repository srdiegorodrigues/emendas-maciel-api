const catchAsync = require("../utils/catchAsync");
const ApiResponse = require("../utils/ApiResponse");
const notificationService = require("../services/notification.service");

const notificationController = {
  list: catchAsync(async (req, res) => {
    const notifications = await notificationService.list(req.user.id);
    const unread = await notificationService.countUnread(req.user.id);
    return ApiResponse.ok(res, notifications, { unread });
  }),

  markAsRead: catchAsync(async (req, res) => {
    await notificationService.markAsRead(req.params.id, req.user.id);
    return ApiResponse.noContent(res);
  }),

  markAllAsRead: catchAsync(async (req, res) => {
    await notificationService.markAllAsRead(req.user.id);
    return ApiResponse.noContent(res);
  }),
};

module.exports = notificationController;
