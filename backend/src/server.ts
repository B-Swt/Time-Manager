import express, { Request, Response } from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());
const uri = process.env.MONGODB_URI;

if (uri) {
  console.log("URI FOUND => ", uri);
  mongoose
    .connect(uri)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));
} else {
  console.log("URI NOT FOUND");
}

app.get("/api/check", function (req, res) {
  return res.send("API is working !");
});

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
app.listen(PORT, () =>
  console.log(`[SUCCESS] BACKEND IS RUNNING ON PORT ${PORT}`)
);
