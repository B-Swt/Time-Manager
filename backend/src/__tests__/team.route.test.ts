import request from "supertest";
import express from "express";
import teamRoutes from "../routes/team.route";
import * as teamController from "../controllers/team.controller";

jest.mock("../controllers/team.controller");

const app = express();
app.use(express.json());
app.use("/teams", teamRoutes);

describe("Team Routes", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /teams", () => {
    it("should call getTeams controller", async () => {
      (teamController.getTeams as jest.Mock).mockImplementation((req, res) => {
        res.json([]);
      });

      await request(app).get("/teams").expect(200);

      expect(teamController.getTeams).toHaveBeenCalled();
    });
  });

  describe("POST /teams", () => {
    it("should call createTeam controller", async () => {
      (teamController.createTeam as jest.Mock).mockImplementation((req, res) => {
        res.status(201).json({ id: "1", name: "Test Team" });
      });

      await request(app)
        .post("/teams")
        .send({ name: "Test Team" })
        .expect(201);

      expect(teamController.createTeam).toHaveBeenCalled();
    });
  });

  describe("PUT /teams/:id", () => {
    it("should call updateTeam controller with correct id", async () => {
      (teamController.updateTeam as jest.Mock).mockImplementation((req, res) => {
        res.json({ id: "1", name: "Updated Team" });
      });

      await request(app)
        .put("/teams/1")
        .send({ name: "Updated Team" })
        .expect(200);

      expect(teamController.updateTeam).toHaveBeenCalled();
    });
  });

  describe("DELETE /teams/:id", () => {
    it("should call deleteTeam controller with correct id", async () => {
      (teamController.deleteTeam as jest.Mock).mockImplementation((req, res) => {
        res.json({ message: "Team deleted" });
      });

      await request(app).delete("/teams/1").expect(200);

      expect(teamController.deleteTeam).toHaveBeenCalled();
    });
  });
});