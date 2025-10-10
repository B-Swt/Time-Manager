import express, { Application } from "express";
import cors from "cors";
import userRoutes from "./routes/user.route";
import teamRoutes from "./routes/team.route";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/teams", teamRoutes);

export default app;
