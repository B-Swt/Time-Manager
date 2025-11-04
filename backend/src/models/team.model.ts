import { Document, Schema, model } from "mongoose";

export interface ITeam extends Document {
  name: string;
  description: string;
  manager: string;
  members: string[];
}

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  manager: { type: String, ref: "Manager", required: true },
  members: [{ type: String, ref: "User" }],
});

export const Team = model<ITeam>("Team", teamSchema);
