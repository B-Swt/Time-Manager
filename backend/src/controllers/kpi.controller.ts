import { Request, Response } from "express";
import { Clock } from "../models/clock.model";
import { User } from "../models/user.model";
import { Team } from "../models/team.model";

export async function getKPIs(request: Request, response: Response) {
  try {
    // Nombre total de clocks
    const totalClocks = await Clock.countDocuments();

    // Nombre total d'utilisateurs
    const totalUsers = await User.countDocuments();

    // Nombre d'utilisateurs par rôle
    const usersByRole = await User.aggregate([
      {
        $group: {
          _id: "$role",
          count: { $sum: 1 },
        },
      },
    ]);

    // Nombre total de teams
    const totalTeams = await Team.countDocuments();

    // Clocks récents (dernières 24h)
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentClocks = await Clock.countDocuments({
      $or: [
        { arrival_time: { $gte: yesterday.toISOString() } },
        { departure_time: { $gte: yesterday.toISOString() } },
      ],
    });

    // Nombre moyen de clocks par utilisateur
    const avgClocksPerUser = totalUsers > 0 ? totalClocks / totalUsers : 0;

    response.status(200).json({
      message: "KPIs retrieved successfully",
      body: {
        totalClocks,
        totalUsers,
        totalTeams,
        recentClocks,
        avgClocksPerUser: parseFloat(avgClocksPerUser.toFixed(2)),
        usersByRole: usersByRole.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {} as Record<string, number>),
      },
    });
  } catch (error) {
    response.status(500).json({
      message: "Error retrieving KPIs",
      error: error,
    });
  }
}
