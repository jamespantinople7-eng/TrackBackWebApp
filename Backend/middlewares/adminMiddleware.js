module.exports = function isAdmin(req, res, next) {
  if (!req.user || req.user.Role !== "Admin") {
    return res.status(403).json({
      success: false,
      message: "Admins only",
    });
  }
  next();
};