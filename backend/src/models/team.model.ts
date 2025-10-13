import { Document, Schema, model } from "mongoose";

export interface ITeam extends Document {
  name: string;
  description: string;
  manager_id: Schema.Types.ObjectId;
  members: Schema.Types.ObjectId[];
}

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  manager_id: { type: Schema.Types.ObjectId, ref: "Manager", required: true },
  members: [{ type: Schema.Types.ObjectId, ref: "Employee" }],
});

export const Team = model<ITeam>("Team", teamSchema);
