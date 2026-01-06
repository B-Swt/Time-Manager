import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User, UserDataState } from "../../types/types";


const initialState: UserDataState = {
  user: {
    _id: null,
    firstName: null,
    lastName: null,
    email: null,
    phoneNumber: null,
    role: null,
  },
  isAuthenticated: false,
  token: null,
};

const userDataSlice = createSlice({
  name: "userData",
  initialState,
  reducers: {
    loginUser: (state, action: PayloadAction<{ user: User; token: string | null; isAuthenticated: boolean }>) => {
      console.log("action.payload :", action.payload.user);

      const { firstName, lastName, email, phoneNumber, role} = action.payload.user;
      const { token, isAuthenticated } = action.payload;
      state.user._id = action.payload.user._id;
      state.user.firstName = firstName;
      state.user.lastName = lastName;
      state.user.email = email;
      state.user.phoneNumber = phoneNumber;
      state.user.role = role;
      state.isAuthenticated = isAuthenticated;
      state.token = token;
    },

    logoutUser: (state) => {
      state.user._id = null;
      state.user.firstName = null;
      state.user.lastName = null;
      state.user.email = null;
      state.user.phoneNumber = null;
      state.user.role = null;
      state.token = null;
      state.isAuthenticated = false;
    },

    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
  },
});

export const {
  loginUser,
  logoutUser,
  setToken,
} = userDataSlice.actions;

export default userDataSlice.reducer;
