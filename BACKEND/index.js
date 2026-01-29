const express = require("express");
require("dotenv").config();

// Import configurations
const connectDatabase = require("./config/database");
const { PORT } = require("./config/constants");

// Import middleware
const corsMiddleware = require("./middleware/cors");
const loggerMiddleware = require("./middleware/logger");
const { errorHandler, notFound } = require("./middleware/errorHandler");

// Import routes
const journalRoutes = require("./routes/journalRoutes");
const emotionRoutes = require("./routes/emotionRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

// Global error handlers
process.on("uncaughtException", (error) => {
  console.error("❌ Uncaught Exception:", error);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("❌ Unhandled Rejection at:", promise, "reason:", reason);
});

// Initialize Express app
const app = express();

// Connect to database
connectDatabase();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);
app.use(corsMiddleware);

// Root route
app.get("/", (req, res) => {
  res.json({ message: "AI Service API is running" });
});

// Test route
app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "API working!" });
});

// API Routes
app.use("/api/journal", journalRoutes);
app.use("/api/journals", journalRoutes);
app.use("/api/emotions", emotionRoutes);
app.use("/api/burnout", emotionRoutes);
app.use("/api/analyze", analyticsRoutes);

// Error handling middleware (must be last)
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log("\n📝 Available Endpoints:\n");

  console.log("1️⃣  POST /api/journal - Create journal entry (saves to DB)");
  console.log("   Sample Body:");
  console.log(
    '   { "text": "I had a really stressful day at work today. Too many meetings and deadlines." }\n',
  );

  console.log("2️⃣  GET /api/journals - Get all journal entries");
  console.log("   No body required\n");

  console.log("3️⃣  GET /api/journal/:id - Get specific journal entry");
  console.log("   Replace :id with journal entry ID\n");

  console.log("4️⃣  DELETE /api/journal/:id - Delete journal entry");
  console.log("   Replace :id with journal entry ID\n");

  console.log("5️⃣  POST /api/emotions");
  console.log("   Sample Body:");
  console.log(
    '   { "text": "I feel overwhelmed and anxious about my upcoming presentation." }\n',
  );

  console.log("6️⃣  GET /api/analyze - Get analytics from all saved journals");
  console.log("   No body required\n");

  console.log("7️⃣  POST /api/burnout");
  console.log("   Sample Body:");
  console.log(
    '   { "emotions": [{"name": "stressed", "intensity": 8}, {"name": "tired", "intensity": 7}] }\n',
  );

  console.log("💡 Test with curl:");
  console.log(
    `   curl -X POST http://localhost:${PORT}/api/journal -H "Content-Type: application/json" -d "{\\"text\\": \\"I had a stressful day\\"}"`,
  );
  console.log("");
});
