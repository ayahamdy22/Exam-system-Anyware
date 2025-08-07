const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const AppError = require("./utils/appError");
const announcement = require("./routes/announcementRoutes");
const quizRoutes = require("./routes/quizRoutes");

dotenv.config();
connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Exames System API",
    status: "success",
  });
});

// Routes
app.use("/api/announcement", announcement);
app.use("/api/quiz", quizRoutes);

app.use((req, res, next) => {
  next(new AppError(404, "Route not found"));
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.status || "error",
    message: err.message || "Something went wrong",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("App is running on port: ", PORT);
});
