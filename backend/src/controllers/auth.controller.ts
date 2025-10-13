import bcrypt from "bcrypt";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { Employee } from "../models/employee.model";
import { Manager } from "../models/manager.model";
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
    arrival_time,
    departure_time,
    manager_id,
    team_id,
  } = request.body;
  try {
    const _manager = new Manager({});
    const _employee = new Employee({});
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

    if (role === "manager") {
      (_manager.userId = savedUser._id as any),
        (_manager.department = department);
      await _manager.save();
    }

    if (role === "employee") {
      _employee.userId = savedUser._id as any;
      _employee.arrival_time = arrival_time;
      _employee.departure_time = departure_time;
      _employee.manager_id = manager_id;
      _employee.team_id = team_id;
      _employee.save();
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
