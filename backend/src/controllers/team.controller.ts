import { Request, Response } from "express";
import * as teamService from "../services/team.service";


/// [C]RUD Team Controller
export const createTeam = async (req: Request, res: Response) => {
  try {
    const team = await teamService.create(req.body);
    res.status(201).json(team);
  } catch (error) {
    res.status(400).json({ error: "Invalid data" });
  }
};

/// CR[U]D Team Controller
export const updateTeam = async (req: Request, res: Response) => {
  try {
    console.log("Updating team with data:", req.body);
    const team = await teamService.update(req.params.id, req.body);
    res.json(team);
  } catch (error: any) {
    if (error.message === "NotFound") return res.status(404).json({ error: "Team not found" });
    res.status(400).json({ error: "Invalid data" });
  }
};
/// C[R]UD Team Controller
export const getTeams = async (req: Request, res: Response) => {
  try {
    const teams = await teamService.getAll();
    res.json(teams);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

/// CRU[D] Team Controller
export const deleteTeam = async (req: Request, res: Response) => {
  try {
    await teamService.remove(req.params.id);
    res.json({ message: "Team deleted" });
  } catch (error: any) {
    if (error.message === "NotFound") return res.status(404).json({ error: "Team not found" });
    res.status(500).json({ error: "Server error" });
  }
};
