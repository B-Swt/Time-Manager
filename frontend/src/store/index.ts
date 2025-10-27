import { configureStore } from "@reduxjs/toolkit";
import loadedDataReducer from "./slices/loadedDataSlice";
import userDataReducer from "./slices/userDataSlice";
import teamDataReducer from "./slices/teamDataSlice";
import clockDataReducer from "./slices/clockDataSlice";
import employeeDataReducer from "./slices/employeeDataSlice";
import managerDataReducer from "./slices/managerDataSlice";

const store = configureStore({
  reducer: {
    loadedData: loadedDataReducer,
    userData: userDataReducer,
    teamData: teamDataReducer,
    clockData: clockDataReducer,
    employeeData: employeeDataReducer,
    managerData: managerDataReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
