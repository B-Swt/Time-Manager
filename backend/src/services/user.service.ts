import bcrypt from "bcrypt";
import { User } from "../models/user.model";

// Les données qui interragissent avec la BD (Les requetes)
export const UserService = {
  createUser: async (userData: any) => {
    if (userData.password) {
      const saltLen = 10;
      userData.password = await bcrypt.hash(userData.password, saltLen);
    }

    const newUser = new User(userData);
    return await newUser.save();
  },

  getAll: async () => {
    return await User.find();
  },

  getUser: async (id: string) => {
    return await User.findById(id);
  },

  updateUser: async (id: string, updatedData: any) => {
    if (updatedData.password) {
      const saltLen = 10;
      updatedData.password = await bcrypt.hash(updatedData.password, saltLen);
    }
    return await User.findByIdAndUpdate(id, updatedData, { new: true });
  },

  deleteUser: async (id: string) => {
    return await User.findByIdAndDelete(id);
  },

  verifyPassword: async (plainPassword: string, hashedPassword: string) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
  },
};
