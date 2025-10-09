import app from "./app";
import mongoose from "mongoose";

// Health verification du endpoint pour CI/CD
app.get("/health", function (req, res) {
  const healthData = {
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    mongodb: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  };
  return res.status(200).json(healthData);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`[SUCCESS] Server running on port ${PORT} !`);
});
