const Event = require("../models/eventModel");
const Notification = require("../models/notificationModel");

const subscribers = [];

const generateNotificationContent = (type, sourceUserId, data) => {
  switch (type) {
    case "LIKE":
      return `${sourceUserId} liked your post.`;
    case "COMMENT":
      return `${sourceUserId} commented: "${data.comment}"`;
    case "FOLLOW":
      return `${sourceUserId} started following you.`;
    default:
      return `You have a new notification from ${sourceUserId}.`;
  }
};

const createEvent = async (req, res) => {
  try {
    const { type, sourceUserId, targetUserId, data } = req.body;

    const event = await Event.create({ type, sourceUserId, targetUserId, data });
    const content = generateNotificationContent(type, sourceUserId, data);
    const notification = await Notification.create({
      userId: targetUserId,
      type,
      content,
    });
    subscribers.forEach((socket) => {
      if (socket.userId === targetUserId) {
        socket.emit("newNotification", notification);
      }
    });

    res.status(201).json({ event, notification });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const getNotifications = async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = await Notification.find({ userId }).sort({ timestamp: -1 });
    res.status(200).json(notifications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const registerSocket = (socket, userId) => {
  socket.userId = userId;
  subscribers.push(socket);

  socket.on("disconnect", () => {
    const index = subscribers.indexOf(socket);
    if (index > -1) subscribers.splice(index, 1);
  });
};

module.exports = { createEvent, getNotifications, registerSocket };
