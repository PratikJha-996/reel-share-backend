const User = require("../models/user.model");

exports.isAdmin = async (req, res, next) => {
  const user = await User.findById(req.user.id);

  if (user.role !== "admin") {
    return res.status(403).json({
      message: "Access Denied. Admin Only.",
    });
  }

  next();
};
