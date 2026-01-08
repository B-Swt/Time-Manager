import cors from "cors";
import express, { Application } from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.route";
import clockRoutes from "./routes/clock.route";
import teamRoutes from "./routes/team.route";
import userRoutes from "./routes/user.route";
import kpiRoutes from "./routes/kpi.route";

const app: Application = express();

app.use(cors({
  origin: "http://localhost:8080",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/users", userRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/clocks", clockRoutes);
app.use("/api/kpi", kpiRoutes);

app.get("/api/health", function (req, res) {
  const healthData = {
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    mongodb:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  };

  return res.status(200).json(healthData);
});

export default app;
