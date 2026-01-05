import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

const JWT_SECRET = process.env.JWT_SECRET ?? "secretpsw55455";

export const requireSignin = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.token;
    
    if (!token) {
      throw "Authentication is required";
    }
    
    const verifytoken: any = jwt.verify(token, JWT_SECRET);
    const rootuser = await User.findById(verifytoken._id);
    
    if (!rootuser) {
      throw "User not found";
    }
    
    req.user = rootuser;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Authorization required" });
  }
};

export const checkAdmin = (req: any, res: Response, next: NextFunction) => {
  if (req.user?.role !== "admin") {
    return res.status(400).json({ message: "User is not admin" });
  }
  next();
};
