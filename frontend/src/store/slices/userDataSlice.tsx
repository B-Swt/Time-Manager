import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User, UserDataState } from "../../types/types";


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
    // Action to set user data
    setUserData: (state, action: PayloadAction<any>) => {
      console.log("setUserData action payload:", action.payload);
      const { firstname, lastname, email, phoneNumber, role, isAuthenticated, token } = action.payload;
      state.user.firstname = firstname;
      state.user.lastname = lastname;
      state.user.email = email;
      state.user.phoneNumber = phoneNumber;
      state.user.role = role;
      state.isAuthenticated = isAuthenticated;
      state.token = token;
    },

    // Action to log the user
    loginUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user.firstname = action.payload.user.firstName;
      state.user.lastname = action.payload.user.lastName;
      state.user.email = action.payload.user.email;
      state.user.phoneNumber = action.payload.user.phoneNumber;
      state.user.role = action.payload.user.role;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },

    // Action to log out the user
    logoutUser: (state) => {
      state.user.firstname = null;
      state.user.lastname = null;
      state.user.email = null;
      state.user.phoneNumber = null;
      state.user.role = null;
      state.token = null;
      state.isAuthenticated = false;
    },

    // Action to set the token (useful for persistence)
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
  },
});

export const {
  loginUser,
  logoutUser,
  setToken,
  setUserData
} = userDataSlice.actions;

export default userDataSlice.reducer;
