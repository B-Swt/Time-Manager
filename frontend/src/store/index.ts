import { configureStore } from "@reduxjs/toolkit";
import loadedDataReducer from "./slices/loadedDataSlice";

const store = configureStore({
  reducer: {
    loadedData: loadedDataReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
