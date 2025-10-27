import bcrypt from "bcrypt";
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

export async function signup(request: Request, response: Response) {
  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    password,
    role,
    department,
    manager,
    team,
  } = request.body;
  try {
    const alreadyAUser = await User.findOne({ email });
    if (alreadyAUser) {
      throw "User is already present in the database with this email address";
    }

    const hash_password = await bcrypt.hash(password, 10);
    const _user = new User({
      firstName,
      lastName,
      email,
      phoneNumber,
      password: hash_password,
      role,
    });

    const savedUser = await _user.save();

    if (role === "manager" && department) {
      savedUser.department = department;
      await savedUser.save();
    }

    if (role === "employee" && manager && team) {
      savedUser.manager = manager;
      savedUser.team = team;
      await savedUser.save();
    }

    response.status(200).json({
      message: "User is signed up successfully",
      body: { User: savedUser },
    });
  } catch (error) {
    response.status(400).json({
      message: "Error while saving the user",
      error: JSON.stringify(error),
    });
  }
}
