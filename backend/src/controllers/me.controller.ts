import { Request, Response } from "express";

export async function getCurrentUser(request: Request, response: Response) {
  try {
    const user = (request as any).user;
    
    if (!user) {
      return response.status(401).json({ message: "Not authenticated" });
    }

    response.status(200).json({
      message: "User retrieved successfully",
      body: { user },
    });
  } catch (error) {
    response.status(400).json({ message: "Error retrieving user", body: error });
  }
}
