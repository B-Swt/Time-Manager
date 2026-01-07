import { Document, Schema, Types, model } from "mongoose";

export interface ITeam extends Document {
  _id: Types.ObjectId;
  name: string;
  description: string;
  manager: string;
  managerId: Types.ObjectId;
  members: Types.ObjectId[];
}

const teamSchema = new Schema<ITeam>({
  _id: { type: Schema.Types.ObjectId, auto: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  manager: { type: String, required: true },
  managerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  members: [{ type: Schema.Types.ObjectId, ref: "User" }],
});

export const Team = model<ITeam>("Team", teamSchema);
