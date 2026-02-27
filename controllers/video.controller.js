exports.getVideos = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sort = req.query.sort || "latest";

    const data = await videoService.getVideos(page, limit, sort);

    res.json(data);
  } catch (error) {
    next(error);
  }
};