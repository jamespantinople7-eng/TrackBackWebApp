module.exports = function isAdmin(req, res, next) {
  try {
    // authMiddleware should already set req.user with Role
    if (req.user && req.user.Role === "Admin") {
      return next();
    }
    return res.status(403).json({
      success: false,
      message: "Admin access only.",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
