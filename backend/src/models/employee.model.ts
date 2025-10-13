import mongoose, { Document, Schema, model } from "mongoose";

export interface IEmployee extends Document {
  userId: Schema.Types.ObjectId;
  arrival_time: string;
  departure_time: string;
  manager_id: Schema.Types.ObjectId;
  team_id: Schema.Types.ObjectId;
}

const employeeSchema = new Schema<IEmployee>({
  userId: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  arrival_time: { type: String, required: true },
  departure_time: { type: String, required: true },
  manager_id: { type: Schema.Types.ObjectId, required: true, ref: "Manager" },
  team_id: { type: Schema.Types.ObjectId, required: true, ref: "Team" },
});

export const Employee = model<IEmployee>("Employee", employeeSchema);
