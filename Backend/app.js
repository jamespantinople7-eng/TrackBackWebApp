const express = require("express");
const cors = require("cors");
const path = require("path");
const sequelize = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const foundItemRoutes = require("./routes/foundItemRoutes");
const lostItemRoutes = require("./routes/lostItemRoutes");
const claimRoutes = require("./routes/claimRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/api/auth", authRoutes);
app.use("/api/found", foundItemRoutes);
app.use("/api/lost", lostItemRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/profile", profileRoutes);

// 🔹 root of the project (TRACKBACKWEBAPP)
const rootDir = path.join(__dirname, "..");

// 🔹 serve /uploads from the folder outside Backend
app.use("/uploads", express.static(path.join(rootDir, "uploads")));

// Test DB connection
sequelize.sync()
  .then(() => console.log("Database synced"))
  .catch(err => console.error(err));

module.exports = app;
