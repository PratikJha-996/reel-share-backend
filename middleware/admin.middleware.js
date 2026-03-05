const adminMiddleware = (req, res, next) => {
  next(); // allow everything for now
};

module.exports = adminMiddleware;