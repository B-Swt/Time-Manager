import mongoose, { Document, Schema, model } from "mongoose";

export interface IClock extends Document {
  userId: Schema.Types.ObjectId;
  arrival_time: string;
  departure_time: string;
}

const clockSchema = new Schema<IClock>({
  userId: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  arrival_time: { type: String, required: true },
  departure_time: { type: String, required: true },
});

export const Clock = model<IClock>("Clock", clockSchema);
