const cors = require("cors");
const dotenv = require("dotenv");
const express = require("express");
const helmet = require("helmet");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const planRoutes = require("./routes/planRoutes");
const { authLimiter } = require("./middleware/rateLimiter");
const sanitizeInput = require("./middleware/sanitizeInput");
const { notFound, errorHandler } = require("./middleware/errorHandlers");

dotenv.config();

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  })
);

app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(sanitizeInput);

app.get("/api/test", (_req, res) => {
  res.status(200).json({ message: "PhysioTrack API is running" });
});

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/plans", planRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3001;

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.warn("JWT_SECRET should be at least 32 characters in .env");
  }

  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});