// services/notificationService.js
const { Notifications } = require("../models");
const generateID = require("../utils/generateID");

module.exports = {
  async createNotification(userID, message) {
    return await Notifications.create({
      NotificationID: generateID(),
      UserID: userID,
      Message: message,
      IsReadUser: 0,
      IsReadAdmin: 0,
      CreatedAt: new Date(),
    });
  },

  async getUserNotifications(userID) {
    return await Notifications.findAll({
      where: { UserID: userID },
      order: [["CreatedAt", "DESC"]],
    });
  },

  async getAllNotifications() {
    // for admin view
    return await Notifications.findAll({
      order: [["CreatedAt", "DESC"]],
    });
  },

  async markUserRead(notificationID, userID) {
    return await Notifications.update(
      { IsReadUser: 1 },
      { where: { NotificationID: notificationID, UserID: userID } }
    );
  },

  async markAdminRead(notificationID) {
    return await Notifications.update(
      { IsReadAdmin: 1 },
      { where: { NotificationID: notificationID } }
    );
  },
};
