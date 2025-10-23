import { configureStore } from "@reduxjs/toolkit";
import loadedDataReducer from "./slices/loadedDataSlice";
import userDataReducer from "./slices/userDataSlice";

const store = configureStore({
  reducer: {
    loadedData: loadedDataReducer,
    userData: userDataReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
