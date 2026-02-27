const getVideos = async (page, limit, sort) => {
  const skip = (page - 1) * limit;

  let sortOption = {};

  if (sort === "latest") {
    sortOption = { createdAt: -1 };
  } else if (sort === "likes") {
    sortOption = { likes: -1 };
  }

  const totalVideos = await Video.countDocuments();

  const videos = await Video.find()
    .sort(sortOption)
    .skip(skip)
    .limit(limit);

  return {
    totalVideos,
    totalPages: Math.ceil(totalVideos / limit),
    currentPage: page,
    videos,
  };
};