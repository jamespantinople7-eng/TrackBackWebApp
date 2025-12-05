// services/profileService.js
const { User, FoundItems, Claims } = require("../models");

module.exports = {
  async getProfile(userId) {
    const user = await User.findByPk(userId, {
      attributes: [
        "UserID",
        "FirstName",
        "LastName",
        "Email",
        "BirthDate",
        "Role",
        "ProfilePath",
      ],
    });

    if (!user) throw new Error("User not found");

    return user;
  },

  async updateProfile(userId, payload) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error("User not found");

    // Email uniqueness check (if changed)
    if (payload.Email && payload.Email !== user.Email) {
      const exists = await User.findOne({
        where: { Email: payload.Email },
      });
      if (exists) {
        throw new Error("Email is already in use by another account.");
      }
    }

    if (payload.FirstName !== undefined) user.FirstName = payload.FirstName;
    if (payload.LastName !== undefined) user.LastName = payload.LastName;
    if (payload.Email !== undefined) user.Email = payload.Email;
    if (payload.BirthDate !== undefined && payload.BirthDate !== "") {
      user.BirthDate = payload.BirthDate; // "YYYY-MM-DD" from <input type="date">
    }
    if (payload.ProfilePath !== undefined) {
      user.ProfilePath = payload.ProfilePath;
    }

    await user.save();

    const plain = user.toJSON();
    delete plain.PasswordHash;

    return plain;
  },

  async getUserStats(userId) {
    // 1) Items Found: all found items reported by this user
    const itemsFound = await FoundItems.count({
      where: { UserID: userId },
    });

    // 2) Items Returned:
    //    claims that are Approved for items reported by this user
    const itemsReturned = await Claims.count({
      where: { Status: "Approved" },
      include: [
        {
          model: FoundItems,
          required: true,
          where: { UserID: userId },
        },
      ],
    });

    // 3) Reports Submitted:
    //    for now treat as "all found items reported by this user"
    //    (you can add LostItems later if you create that model)
    const reportsSubmitted = itemsFound;

    return {
      itemsFound,
      itemsReturned,
      reportsSubmitted,
    };
  },
};
