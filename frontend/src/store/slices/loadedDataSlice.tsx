import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { KPIs, LoadedDataState, Teams, User } from "../../types/types";

const initialState: LoadedDataState = {
  detail: {
    users: [],
    teams: [],
    managers: [],
    employees: [],
    kpis: null,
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
      if (Array.isArray(users)) {
        users.forEach((user) => {
          if (user.role === "manager") {
            state.detail.managers.push(user);
          }
        });
      }
    },

    setEmployees: (state) => {
      state.detail.employees = [];
      const users = state.detail.users;
      if (Array.isArray(users)) {
        users.forEach((user) => {
          if (user.role === "employee") {
            state.detail.employees.push(user);
          }
        });
      }
    },

    setTeams: (state, action: PayloadAction<Teams[]>) => {
      state.detail.teams = [];
      state.detail.teams = action.payload;
    },

    setKPIs: (state, action: PayloadAction<KPIs>) => {
      state.detail.kpis = action.payload;
    }

  },
}) satisfies { reducer: (state: LoadedDataState, action: { type: string; payload: unknown }) => LoadedDataState };

export const {
  setUsers,
  setManagers,
  setEmployees,
  setTeams,
  setKPIs
} = loadedDataSlice.actions;

export default loadedDataSlice.reducer;