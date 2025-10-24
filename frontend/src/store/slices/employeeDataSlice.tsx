import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Employee, User } from "../../types/types";

interface EmployeeDataState {
  currentEmployee: Employee | null;
  employeeUser: User | null;
  isEmployeeLoaded: boolean;
}

const initialState: EmployeeDataState = {
  currentEmployee: null,
  employeeUser: null,
  isEmployeeLoaded: false,
};

const employeeDataSlice = createSlice({
  name: "employeeData",
  initialState,
  reducers: {
    // Action to set the current employee
    setCurrentEmployee: (state, action: PayloadAction<Employee>) => {
      state.currentEmployee = action.payload;
      state.isEmployeeLoaded = true;
    },

    // Action to set the employee's user information
    setEmployeeUser: (state, action: PayloadAction<User>) => {
      state.employeeUser = action.payload;
    },

    // Action to set both employee and user data
    setEmployeeData: (
      state,
      action: PayloadAction<{ employee: Employee; user: User }>
    ) => {
      state.currentEmployee = action.payload.employee;
      state.employeeUser = action.payload.user;
      state.isEmployeeLoaded = true;
    },

    // Action to update the current employee information
    updateCurrentEmployee: (state, action: PayloadAction<Partial<Employee>>) => {
      if (state.currentEmployee) {
        state.currentEmployee = { ...state.currentEmployee, ...action.payload };
      }
    },

    // Action to update the employee's manager
    updateEmployeeManager: (state, action: PayloadAction<string>) => {
      if (state.currentEmployee) {
        state.currentEmployee.manager_id = action.payload;
      }
    },

    // Action to update the employee's team
    updateEmployeeTeam: (state, action: PayloadAction<string>) => {
      if (state.currentEmployee) {
        state.currentEmployee.team_id = action.payload;
      }
    },

    // Action to clear the current employee data
    clearEmployeeData: (state) => {
      state.currentEmployee = null;
      state.employeeUser = null;
      state.isEmployeeLoaded = false;
    },
  },
});

export const {
  setCurrentEmployee,
  setEmployeeUser,
  setEmployeeData,
  updateCurrentEmployee,
  updateEmployeeManager,
  updateEmployeeTeam,
  clearEmployeeData,
} = employeeDataSlice.actions;

export default employeeDataSlice.reducer;
