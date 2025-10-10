import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

const JWT_SECRET = process?.env?.JWT_SECRET ?? "secretpsw55455";

export async function signin(request: Request, response: Response) {
  const { email, password } = request.body;

  try {
    const user = await User.findOne({ email });

    if (user) {
      const isPasswordMatched = await user.authenticate(password);

      if (isPasswordMatched) {
        const token = jwt.sign({ _id: user._id, role: user.role }, JWT_SECRET, {
          expiresIn: "1h",
        });

        response.status(200).json({
          message: "User is signed in successfully",
          body: { token, user },
        });
      } else {
        throw "Password is incorrect";
      }
    } else {
      throw "User not found";
    }
  } catch (error) {
    response.status(400).json({ message: "Error in signing in", body: error });
  }
}
