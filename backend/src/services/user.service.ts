import { User } from "../models/user.model";

export const UserService = {
  getAll: async () => {
    return await User.find();
  },
};
