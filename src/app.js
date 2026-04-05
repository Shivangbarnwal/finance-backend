const express = require("express");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

app.use(express.json());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: "Too many requests, please try again later"
  }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Too many auth attempts, try again later"
  }
});

app.use("/api/auth", authLimiter, authRoutes);

app.use("/api/users", apiLimiter, userRoutes);

app.use("/api/transactions", apiLimiter, transactionRoutes);

app.use("/api/analytics", apiLimiter, analyticsRoutes);

module.exports = app;