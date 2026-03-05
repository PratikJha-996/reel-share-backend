const express = require("express");
const router = express.Router();

const {
  uploadVideo,
  likeVideo,
  commentVideo,
  getVideos,
  getTrendingVideos,
  getFollowingFeed,
  deleteVideo,
} = require("../controllers/video.controller");

const { protect } = require("../middleware/auth.middleware");
const { isAdmin } = require("../middleware/admin.middleware");
const { upload } = require("../middleware/upload.middleware");

router.get("/videos", protect, isAdmin, getVideos);
router.get("/trending", getTrendingVideos);
router.get("/following", protect, getFollowingFeed);
router.get("/", getVideos);
router.post("/upload", protect, upload.single("video"), uploadVideo);
router.put("/like/:id", protect, likeVideo);
router.post("/comment/:id", protect, commentVideo);
router.delete("/admin/delete/:id", protect, isAdmin, deleteVideo);

module.exports = router;
