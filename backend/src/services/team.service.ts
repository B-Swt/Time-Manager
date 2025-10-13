import mongoose from "mongoose";
import { Team } from "../models/team.model";

export async function getAll() {
  return Team.find().populate("members manager");
}

export async function getById(id: string) {
  if (!mongoose.isValidObjectId(id)) throw new Error("NotFound");
  const team = await Team.findById(id).populate("members manager");
  if (!team) throw new Error("NotFound");
  return team;
}

export async function create(data: any) {
  const members = data.members || [];
  if (!members.includes(data.manager)) {
    members.push(data.manager);
  }
  const team = new Team({ ...data, members });
  await team.save();
  return team;
}

export async function update(id: string, data: any) {
  if (!mongoose.isValidObjectId(id)) throw new Error("NotFound");
  const team = await Team.findByIdAndUpdate(id, data, { new: true });
  if (!team) throw new Error("NotFound");
  return team;
}

export async function remove(id: string) {
  if (!mongoose.isValidObjectId(id)) throw new Error("NotFound");
  const team = await Team.findByIdAndDelete(id);
  if (!team) throw new Error("NotFound");
  return team;
}
