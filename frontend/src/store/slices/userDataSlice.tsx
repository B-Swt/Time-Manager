import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserDataState } from "../../types/types";


const initialState: UserDataState = {
  user: {
    firstname: null,
    lastname: null,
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
    loginUser: (state, action: PayloadAction<any>) => {
      console.log("action.payload :", action.payload.user);

      const { firstName, lastName, email, phoneNumber, role} = action.payload.user;
      const { token, isAuthenticated } = action.payload;
      state.user.firstname = firstName;
      state.user.lastname = lastName;
      state.user.email = email;
      state.user.phoneNumber = phoneNumber;
      state.user.role = role;
      state.isAuthenticated = isAuthenticated;
      state.token = token;
    },

    logoutUser: (state) => {
      state.user.firstname = null;
      state.user.lastname = null;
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
