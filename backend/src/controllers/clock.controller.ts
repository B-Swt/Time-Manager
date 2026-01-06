import { Request, Response } from "express";
import { Clock } from "../models/clock.model";

export async function newClock(request: Request, response: Response) {
  try {
    const {
      userId,
      userFirstName,
      userLastName,
      departure_time,
      arrival_time,
    } = request.body;
    const data = {
      userId,
      userFirstName,
      userLastName,
      departure_time,
      arrival_time,
    };

    const userNewClock = new Clock(data);

    const savedClock = await userNewClock.save();

    if (savedClock) {
      response.status(200).json({
        message: "SUCCESS User Clock Added !",
        body: savedClock,
      });
    } else {
      response.status(404).json({
        message: "User not found",
      });
    }
  } catch (error) {
    response.status(500).json({
      message: "Error updating clock",
      error: error,
    });
  }
}

export async function getClocks(request: Request, response: Response) {
  try {
    const clocks = await Clock.find();

    response.status(200).json({
      message: "SUCCESS Clocks Retrieved !",
      body: clocks,
    });
  } catch (error) {
    response.status(500).json({
      message: "Error retrieving clocks",
      error: error,
    });
  }
}
