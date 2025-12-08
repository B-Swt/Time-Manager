import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User, UserDataState } from "../../types/types";


const initialState: UserDataState = {
  firstname: null,
  lastname: null,
  email: null,
  phoneNumber: null,
  role: null,
  isAuthenticated: false,
  token: null,
};

const userDataSlice = createSlice({
  name: "userData",
  initialState,
  reducers: {
    // Action to set user data
    setUserData: (state, action: PayloadAction<UserDataState>) => {
      const { firstname, lastname, email, phoneNumber, role, isAuthenticated, token } = action.payload;
      state.firstname = firstname;
      state.lastname = lastname;
      state.email = email;
      state.phoneNumber = phoneNumber;
      state.role = role;
      state.isAuthenticated = isAuthenticated;
      state.token = token;
    },

    // Action to log the user
    loginUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },

    // Action to log out the user
    logoutUser: (state) => {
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
} = userDataSlice.actions;

export default userDataSlice.reducer;
