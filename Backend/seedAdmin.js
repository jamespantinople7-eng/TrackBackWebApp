// seedAdmin.js
const bcrypt = require("bcryptjs");
const sequelize = require("./config/db");
const { User } = require("./models");       // same style as your auth service
const generateID = require("./utils/generateID");

(async () => {
  try {
    // Check DB connection
    await sequelize.authenticate();
    console.log("DB connected ✅");

    const email = "admin@trackback.com";
    const plainPassword = "admin123";

    // Avoid duplicate admin
    const exists = await User.findOne({ where: { Email: email } });
    if (exists) {
      console.log("Admin already exists with email:", email);
      process.exit(0);
    }

    // 🔐 hash password using bcryptjs (same as in your register)
    const passwordHash = await bcrypt.hash(plainPassword, 10);

    const adminUser = await User.create({
      UserID: generateID(),
      FirstName: "Admin",
      LastName: "User",
      Email: email,
      PasswordHash: passwordHash,
      BirthDate: null,
      Role: "Admin",
      ProfilePath: "/uploads/default.png",
    });

    console.log("Admin user created:");
    console.log({
      UserID: adminUser.UserID,
      Email: adminUser.Email,
      Role: adminUser.Role,
      Password: plainPassword, // so you remember what to log in with
    });

    process.exit(0);
  } catch (err) {
    console.error("Error seeding admin:", err);
    process.exit(1);
  }
})();
