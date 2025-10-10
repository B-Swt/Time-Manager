import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

const JWT_SECRET = process?.env?.JWT_SECRET ?? "secretpsw55455";

export async function signin(request: Request, response: Response) {
  const { email, password } = request.body;
  console.log("Got email ", email);
  console.log("Got password ", password);

  try {
    const user = await User.findOne({ email });

    console.log("user found => ", user);
    if (user) {
      const isPasswordMatched = await user.authenticate(password);
      console.log("isPasswordMatched result => ");
      console.log(isPasswordMatched);
      if (isPasswordMatched) {
        console.log("inside condition");

        console.log("user id => ", user._id);
        console.log("user role => ", user.role);
        console.log("JWT_SECRET => ", JWT_SECRET);

        const token = jwt.sign({ _id: user._id, role: user.role }, JWT_SECRET, {
          expiresIn: "1h",
        });

        console.log("token created => ", token);
        response.status(200).json({
          message: "User is signed in successfully",
          body: { token, user },
        });

        console.log("response => ");
        console.log(response.status);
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
