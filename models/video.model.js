const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    caption: {
      type: String,
      default: "",
    },
    score: {
    type: Number,
    default: 0,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        text: String,
      },
    ],
  },
  { timestamps: true }
);
videoSchema.index({ createdAt: -1 });
videoSchema.index({ score: -1 });
videoSchema.index({ createdAt: -1 });
videoSchema.index({ likes: -1 });


module.exports = mongoose.model("Video", videoSchema);
