const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');

// @desc Get user notifications
exports.getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort('-createdAt');
  res.json(notifications);
});

// @desc Mark notification as read
exports.markRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (notification) {
    notification.read = true;
    await notification.save();
    res.json(notification);
  }
});
