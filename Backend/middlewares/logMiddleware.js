const SystemLogs = require("../models/system_logs.model");
const generateID = require("../utils/generateID");

module.exports = (actionType) => {
  return async (req, res, next) => {
    res.on("finish", async () => {
      try {
        await SystemLogs.create({
          LogID: generateID(),
          UserID: req.user?.UserID || null,
          ActionType: actionType,
          Description: `${req.method} ${req.originalUrl}`,
          Timestamp: new Date()
        });
      } catch (err) {
        console.error("Log failed:", err.message);
      }
    });
    next();
  };
};
