import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../types/types";

interface UserDataState {
  firstname: string | null;
  lastname: string | null;
  email: string | null;
  phoneNumber: string | null;
  role: string | null;
  currentUser: User | null;
  isAuthenticated: boolean;
  token: string | null;
}

const initialState: UserDataState = {
  firstname: null,
  lastname: null,
  email: null,
  phoneNumber: null,
  role: null,
  currentUser: null,
  isAuthenticated: false,
  token: null,
};

const userDataSlice = createSlice({
  name: "userData",
  initialState,
  reducers: {
    // Action to log the user
    loginUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.currentUser = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },

    // Action to log out the user
    logoutUser: (state) => {
      state.currentUser = null;
      state.token = null;
      state.isAuthenticated = false;
    },

    // Action to update the log in user information
    updateCurrentUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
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
  updateCurrentUser,
  setToken,
} = userDataSlice.actions;

export default userDataSlice.reducer;
