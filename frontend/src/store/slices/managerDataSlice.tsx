import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Manager, User, Employee } from "../../types/types";

interface ManagerDataState {
  currentManager: Manager | null;
  managerUser: User | null;
  managedEmployees: Employee[];
  managedUsers: User[];
  isManagerLoaded: boolean;
}

const initialState: ManagerDataState = {
  currentManager: null,
  managerUser: null,
  managedEmployees: [],
  managedUsers: [],
  isManagerLoaded: false,
};

const managerDataSlice = createSlice({
  name: "managerData",
  initialState,
  reducers: {
    // Action to set the current manager
    setCurrentManager: (state, action: PayloadAction<Manager>) => {
      state.currentManager = action.payload;
      state.isManagerLoaded = true;
    },

    // Action to set the manager's user information
    setManagerUser: (state, action: PayloadAction<User>) => {
      state.managerUser = action.payload;
    },

    // Action to set both manager and user data
    setManagerData: (
      state,
      action: PayloadAction<{ manager: Manager; user: User }>
    ) => {
      state.currentManager = action.payload.manager;
      state.managerUser = action.payload.user;
      state.isManagerLoaded = true;
    },

    // Action to set the employees managed by this manager
    setManagedEmployees: (state, action: PayloadAction<Employee[]>) => {
      state.managedEmployees = action.payload;
    },

    // Action to set the users managed by this manager
    setManagedUsers: (state, action: PayloadAction<User[]>) => {
      state.managedUsers = action.payload;
    },

    // Action to update the current manager information
    updateCurrentManager: (state, action: PayloadAction<Partial<Manager>>) => {
      if (state.currentManager) {
        state.currentManager = { ...state.currentManager, ...action.payload };
      }
    },

    // Action to update the manager's department
    updateManagerDepartment: (state, action: PayloadAction<string>) => {
      if (state.currentManager) {
        state.currentManager.department = action.payload;
      }
    },

    // Action to add an employee to the managed list
    addManagedEmployee: (state, action: PayloadAction<Employee>) => {
      state.managedEmployees.push(action.payload);
    },

    // Action to remove an employee from the managed list
    removeManagedEmployee: (state, action: PayloadAction<string>) => {
      state.managedEmployees = state.managedEmployees.filter(
        (employee) => employee._id !== action.payload
      );
    },

    // Action to add a user to the managed users list
    addManagedUser: (state, action: PayloadAction<User>) => {
      state.managedUsers.push(action.payload);
    },

    // Action to remove a user from the managed users list
    removeManagedUser: (state, action: PayloadAction<string>) => {
      state.managedUsers = state.managedUsers.filter(
        (user) => user._id !== action.payload
      );
    },

    // Action to clear the current manager data
    clearManagerData: (state) => {
      state.currentManager = null;
      state.managerUser = null;
      state.managedEmployees = [];
      state.managedUsers = [];
      state.isManagerLoaded = false;
    },
  },
});

export const {
  setCurrentManager,
  setManagerUser,
  setManagerData,
  setManagedEmployees,
  setManagedUsers,
  updateCurrentManager,
  updateManagerDepartment,
  addManagedEmployee,
  removeManagedEmployee,
  addManagedUser,
  removeManagedUser,
  clearManagerData,
} = managerDataSlice.actions;

export default managerDataSlice.reducer;
