import bcrypt from "bcrypt";
import { Document, Schema, Types, model } from "mongoose";

export interface IUser extends Document {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
  department: string;
  manager: string;
  managerId: Types.ObjectId;
  team: string;
  authenticate: (password: string) => boolean;
}

const userSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["employee", "manager", "admin"],
    default: "employee",
  },
  department: { type: String },
  manager: { type: String, default: null },
  managerId: { type: Schema.Types.ObjectId, ref: "User", default: null },
  team: { type: String, default: null },
});

userSchema.methods.authenticate = async function (password: string) {
  const bCryptedPassword = await bcrypt.compare(password, this.password);
  return bCryptedPassword;
};

export const User = model<IUser>("User", userSchema);
