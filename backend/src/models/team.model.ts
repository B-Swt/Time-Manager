import { Document, Schema, model } from "mongoose";

export interface ITeam extends Document {
  name: string;
  description: string;
  manager: string;
}

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  manager: { type: String, ref: "Manager", required: true },
});

export const Team = model<ITeam>("Team", teamSchema);
