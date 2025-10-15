import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Teams, User } from "../../types/types";

interface LoadedDataDetail {
 users: User[];
 teams: Teams[];
 managers: User[];
 employees: User[];
}

interface LoadedDataState {
 detail: LoadedDataDetail;
}

const initialState: LoadedDataState = {
 detail: {
  users: [],
  teams: [],
  managers: [],
  employees: [],
 },
};

const loadedDataSlice = createSlice({
 name: "loadedData",
 initialState,
 reducers: {
  setUsers: (state, action: PayloadAction<User[]>) => {
   state.detail.users = [];
   state.detail.users = action.payload;
  },

  setManagers: (state) => {
   state.detail.managers = [];
   const users = state.detail.users;
   users.map((user) => {
    if (user.role)
     if (user.role === "manager") state.detail.managers.push(user);
   });
  },

  setEmployees: (state) => {
   state.detail.employees = [];
   const users = state.detail.users;
   users.map((user) => {
    if (user.role)
     if (user.role === "employees") state.detail.employees.push(user);
   });
  },

  setTeams: (state, action: PayloadAction<Teams[]>) => {
   state.detail.teams = [];
   state.detail.teams = action.payload;
  }

 },
}) satisfies { reducer: (state: LoadedDataState, action: any) => LoadedDataState };

export const {
 setUsers,
 setManagers,
 setEmployees,
 setTeams
} = loadedDataSlice.actions;

export default loadedDataSlice.reducer;