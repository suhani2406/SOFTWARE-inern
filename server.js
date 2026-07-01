require("dotenv").config();
console.log("🚀 Starting server...");
const express = require("express");
const fs = require("fs");
const path = require("path");

const metricsRouter = require("./routes/metrics");
const summaryRouter = require("./routes/summary");
const getSystemMetrics = require("./services/monitor");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

app.get("/abc", (req, res) => {
  res.send("ABC is working");
});
// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// API Routes
app.use("/metrics", metricsRouter);
app.use("/summary", summaryRouter);
// Home Route
app.get("/", (req, res) => {
  res.send("🚀 System Monitoring Agent is Running");
});

// Dashboard Route
app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Health Check Route
app.get("/health", (req, res) => {
  res.json({
    status: "Healthy",
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});

// Save metrics every 5 seconds
const filePath = path.join(__dirname, "data", "metrics.json");

setInterval(async () => {
  try {
    const metrics = await getSystemMetrics();

    fs.writeFileSync(
      filePath,
      JSON.stringify(metrics, null, 2)
    );

    console.log("✅ Metrics updated");
  } catch (err) {
    console.error("❌ Error writing metrics:", err);
  }
}, 5000);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});