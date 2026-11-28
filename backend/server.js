require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const path = require("path");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./src/routes/auth");
const quizRoutes = require("./src/routes/quizzes");
const attemptRoutes = require("./src/routes/attempts");
const adminRoutes = require("./src/routes/admin");
const { errorHandler } = require("./src/middleware/error");

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: "1mb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));
app.use("/api/auth", authRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/attempts", attemptRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/health", (_req, res) => res.json({ status: "ok", service: "PromptQuizzer API" }));

app.use(express.static(path.join(__dirname, "../frontend")));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});
app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
async function start() {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is required. Copy .env.example to .env.");
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/promptquizzer");
  app.listen(PORT, () => console.log(`PromptQuizzer running at http://localhost:${PORT}`));
}
if (require.main === module) start().catch(err => { console.error(err); process.exit(1); });
module.exports = app;
