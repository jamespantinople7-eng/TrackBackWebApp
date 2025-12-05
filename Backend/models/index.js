const sequelize = require("../config/db");

// Models
const User = require("./users.model");
const Notifications = require("./notifications.model");
const Categories = require("./categories.model");
const FoundItems = require("./found_items.model");
const LostItems = require("./lost_items.model");
const ItemStatusHistory = require("./item_status_history.model");
const ItemAnalytics = require("./item_analytics.model");
const ItemMatch = require("./item_match.model");
const Claims = require("./claims.model");
const Archive = require("./archive.model");
const SystemLogs = require("./system_logs.model");
const PasswordResetTokens = require("./password_reset_tokens.model");

// Associations
User.hasMany(Notifications, { foreignKey: "UserID" });
Notifications.belongsTo(User, { foreignKey: "UserID" });

User.hasMany(FoundItems, { foreignKey: "UserID" });
FoundItems.belongsTo(User, { foreignKey: "UserID" });

Categories.hasMany(FoundItems, { foreignKey: "CategoryID" });
FoundItems.belongsTo(Categories, { foreignKey: "CategoryID" });

FoundItems.hasMany(ItemStatusHistory, { foreignKey: "ItemID" });
ItemStatusHistory.belongsTo(FoundItems, { foreignKey: "ItemID" });

FoundItems.hasMany(ItemAnalytics, { foreignKey: "ItemID" });
ItemAnalytics.belongsTo(FoundItems, { foreignKey: "ItemID" });

FoundItems.hasMany(Claims, { foreignKey: "ItemID" });
Claims.belongsTo(FoundItems, { foreignKey: "ItemID" });

FoundItems.hasMany(ItemMatch, { foreignKey: "FoundItemID" });
ItemMatch.belongsTo(FoundItems, { foreignKey: "FoundItemID" });

FoundItems.hasOne(Archive, { foreignKey: "ItemID" });
Archive.belongsTo(FoundItems, { foreignKey: "ItemID" });

User.hasMany(SystemLogs, { foreignKey: "UserID" });
SystemLogs.belongsTo(User, { foreignKey: "UserID" });

User.hasMany(PasswordResetTokens, { foreignKey: "UserID" });
PasswordResetTokens.belongsTo(User, { foreignKey: "UserID" });

User.hasMany(LostItems, { foreignKey: "UserID" });
LostItems.belongsTo(User, { foreignKey: "UserID" });

Categories.hasMany(LostItems, { foreignKey: "CategoryID" });
LostItems.belongsTo(Categories, { foreignKey: "CategoryID" });

module.exports = {
  sequelize,
  User,
  Notifications,
  Categories,
  FoundItems,
  LostItems,
  ItemStatusHistory,
  ItemAnalytics,
  ItemMatch,
  Claims,
  Archive,
  SystemLogs,
  PasswordResetTokens,
};
