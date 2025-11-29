const { User, PasswordResetTokens } = require("../models");
const generateID = require("../utils/generateID");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

// Create reusable transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // or use host/port if you have custom SMTP
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

module.exports = {
  async sendOtp(email) {
    // 1. Check user exists
    const user = await User.findOne({ where: { Email: email } });
    if (!user) throw new Error("Email not found");

    // 2. Create OTP code
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 3. Save to DB
    await PasswordResetTokens.create({
      TokenID: generateID(),
      UserID: user.UserID,
      Token: otp,
      IssuedAt: new Date(),
      ExpirationTime: new Date(Date.now() + 15 * 60 * 1000), // 15 min
    });

    // 4. Send OTP via email
    try {
      await transporter.sendMail({
        from: `"TrackBack Support" <${process.env.MAIL_USER}>`,
        to: email,
        subject: "TrackBack Password Reset Code",
        text: `Your TrackBack OTP code is: ${otp}. It will expire in 15 minutes.`,
        html: `
          <h2>TrackBack Password Reset</h2>
          <p>Your OTP code is:</p>
          <h1 style="letter-spacing:4px;">${otp}</h1>
          <p>This code will expire in <b>15 minutes</b>. If you did not request this, you can ignore this email.</p>
        `,
      });
    } catch (err) {
      console.error("Error sending OTP email:", err);
      throw new Error("Failed to send OTP email");
    }

    return true;
  },

  async verifyOtp(email, otpCode) {
    const user = await User.findOne({ where: { Email: email } });
    if (!user) throw new Error("User not found");

    const token = await PasswordResetTokens.findOne({
      where: { UserID: user.UserID, Token: otpCode },
    });

    if (!token) throw new Error("Invalid OTP");
    if (token.ExpirationTime < new Date()) throw new Error("OTP expired");

    return true;
  },

  async resetPassword(email, newPassword) {
    const user = await User.findOne({ where: { Email: email } });
    if (!user) throw new Error("User not found");

    const hashed = await bcrypt.hash(newPassword, 10);

    await User.update(
      { PasswordHash: hashed },
      { where: { Email: email } }
    );

    return true;
  },
};
