import mongoose, { Document, Schema, model } from "mongoose";

export interface IManager extends Document {
  userId: Schema.Types.ObjectId;
  department: string;
}

const managerSchema = new Schema<IManager>({
  userId: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  department: String,
});

export const Manager = model<IManager>("Manager", managerSchema);
