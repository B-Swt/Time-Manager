import bcrypt from "bcrypt";
import { Document, Schema, model } from "mongoose";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
  authenticate: (password: string) => boolean;
}

const userSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, required: true, unique: true },
});

userSchema.methods.authenticate = async function (password: string) {
  console.log("comparaison en cours..");
  const bCryptedPassword = await bcrypt.compare(password, this.password);
  console.log("comparaison finis, resultat : ");
  bCryptedPassword
    ? console.log("OK => ", bCryptedPassword)
    : console.log("FAIL FAIL");
  return bCryptedPassword;
};

export const User = model<IUser>("User", userSchema);
