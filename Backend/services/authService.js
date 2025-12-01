const bcrypt = require("bcryptjs");
const { User } = require("../models");
const generateID = require("../utils/generateID");
const { generateAccessToken } = require("../utils/token");

module.exports = {
  async register(data) {
    const exists = await User.findOne({ where: { Email: data.Email } });
    if (exists) throw new Error("Email already registered");

    const hash = await bcrypt.hash(data.Password, 10);

    const user = await User.create({
      UserID: generateID(),
      FirstName: data.FirstName,
      LastName: data.LastName,
      Email: data.Email,
      PasswordHash: hash,
      BirthDate: data.BirthDate,
      Role: "User"
    });

    return user;
  },

  async login({ Email, Password }) {
    const user = await User.findOne({ where: { Email } });

    if (!user) throw new Error("Invalid email or password");

    const match = await bcrypt.compare(Password, user.PasswordHash);
    if (!match) throw new Error("Invalid email or password");

    const token = generateAccessToken({
      UserID: user.UserID,
      Email: user.Email,
      Role: user.Role,
    });

  const parsedUser = user.toJSON ? user.toJSON() : { ...user };

  delete parsedUser.PasswordHash;

    return { token, user: parsedUser};
  }
};
