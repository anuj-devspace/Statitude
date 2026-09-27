import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
// Reloaded for Statitude updates
import { fileURLToPath } from "url";
import path from "path";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";
import progressRoutes from "./routes/progress.js";
import feedbackRoutes from "./routes/feedback.js";
import chatRoutes from "./routes/chat.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

/* ─── Global middleware ───────────────────────────────── */
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files and public testbench
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.static(path.join(__dirname, "public")));

/* ─── Routes ──────────────────────────────────────────── */
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api", feedbackRoutes); // /api/feedback & /api/admin/feedback

/* ─── Root & Health check ───────────────────────────────── */
app.get("/test", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/", (_req, res) => {
  res.json({
    name: "CivicFlow API",
    status: "running",
    message: "Welcome to Municipal Bureaucracy Path Visualizer API",
    testbench: "/test",
    endpoints: {
      interactive_test: "/test",
      health: "/api/health",
      municipalities: "/api/tasks/meta/municipalities",
      searchTasks: "/api/tasks/search?q=",
      register: "POST /api/auth/register",
      login: "POST /api/auth/login"
    }
  });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

/* ─── 404 handler ─────────────────────────────────────── */
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

/* ─── Global error handler ────────────────────────────── */
app.use((err, _req, res, _next) => {
  console.error("💥", err.stack);
  // Multer file-type error
  if (err.message && err.message.includes("Only JPEG")) {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: "Internal server error" });
});

/* ─── Start ───────────────────────────────────────────── */
const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 CivicFlow API running on http://localhost:${PORT}`);
  });
};

start();

export default app;
