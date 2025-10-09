import { User } from "../models/user.model";

export const UserService = {
  createUser: async (userData: any) => {
    return await User.create(userData);
  },

  getAll: async () => {
    return await User.find();
  },

  getUser: async (id: string) => {
    return await User.findById(id);
  },

  updateUser: async (id: string, updatedData: any) => {
    return await User.findByIdAndUpdate(id, updatedData, { new: true });
  },

  deleteUser: async (id: string) => {
    return await User.findByIdAndDelete(id);
  },
};
