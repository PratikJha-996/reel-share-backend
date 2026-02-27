require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");  // 👈 ADD THIS
const rateLimit = require("express-rate-limit"); // if already installed
const { errorHandler } = require("./middleware/error.middleware");

const userRoutes = require("./routes/user.routes");
const videoRoutes = require("./routes/video.routes");

const app = express();

// 🔐 1️⃣ Use Helmet (Security Headers)
app.use(helmet());

// 🔒 2️⃣ Rate Limiter (Optional but recommended)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
});
app.use(limiter);

// 3️⃣ Body Parser
app.use(express.json());

// 4️⃣ Serve Upload Folder
app.use("/uploads", express.static("uploads"));

// 5️⃣ Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// 6️⃣ Routes
app.use("/api/users", userRoutes);
app.use("/api/videos", videoRoutes);

// 7️⃣ Start Server
const PORT = process.env.PORT || 5000;

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
