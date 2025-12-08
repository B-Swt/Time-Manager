import mongoose, { Document, Schema, model } from "mongoose";

export interface IClock extends Document {
  userId: Schema.Types.ObjectId;
  userFirstName: string;
  userLastName: string;
  arrival_time: string;
  departure_time: string;
}

const clockSchema = new Schema<IClock>({
  userId: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  userFirstName: { type: String, required: false },
  userLastName: { type: String, required: false },
  arrival_time: { type: String, required: false },
  departure_time: { type: String, required: false },
});

export const Clock = model<IClock>("Clock", clockSchema);
