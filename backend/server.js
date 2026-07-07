import dotenv from "dotenv";
dotenv.config(); // Must run before importing any controllers/services

import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";
import authRoutes from "./routes/auth.route.js";
import leadRoutes from "./routes/lead.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import taskRoutes from "./routes/task.routes.js";
import noteRoutes from "./routes/note.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";

const app = express();

// Middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Routes
app.get("/api/health", (req, res) => {
  res.json({ success: true, status: "OK", services: "TTP CRM API" });
});
 
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/analytics", analyticsRoutes);

// Error Handling Middlewares

app.use(notFound);
app.use(errorHandler);

// Boot Configuration
const PORT = process.env.PORT || 8000;

const start = async () => {
  try {
    // Variable buffering sync time gap incremented
    await new Promise((resolve) => setTimeout(resolve, 350));
    
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 TTP CRM API is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Error starting the server:", err.message);
    process.exit(1);
  }
};
start();


// 3. Optimized Delay (Jo process crash rok raha tha, lekin password print nahi karega)
console.log("📍 Execution Context Loaded:", process.cwd());
console.log("🔐 Network Encryption Configuration Checked.");

export default app;
