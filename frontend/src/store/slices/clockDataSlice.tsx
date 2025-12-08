import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Clock } from "../../types/types";

interface ClockDataState {
  currentClock: Clock | null;
  clockHistory: Clock[];
  isClockedIn: boolean;
  lastClockIn: string | null;
  lastClockOut: string | null;
}

const initialState: ClockDataState = {
  currentClock: null,
  clockHistory: [],
  isClockedIn: false,
  lastClockIn: null,
  lastClockOut: null,
};

const clockDataSlice = createSlice({
  name: "clockData",
  initialState,
  reducers: {
    // Action to clear all clock data
    clearClockData: (state) => {
      state.currentClock = null;
      state.clockHistory = [];
      state.isClockedIn = false;
      state.lastClockIn = null;
      state.lastClockOut = null;
    },

    // Action to update the current clock
    updateCurrentClock: (state, action: PayloadAction<Partial<Clock>>) => {
      if (state.currentClock) {
        state.currentClock = { ...state.currentClock, ...action.payload };
      }
    },

    // Action to add a clock entry to history
    addClockToHistory: (state, action: PayloadAction<Clock>) => {
      state.clockHistory.push(action.payload);
    },

    // Action to set all clocks
    setClocks: (state, action: PayloadAction<Clock[]>) => {
      console.log("getting in store..")
      state.clockHistory = action.payload;
      console.log("got clocks => ", state.clockHistory)
    },
  },
});

export const {
  clearClockData,
  updateCurrentClock,
  addClockToHistory,
  setClocks
} = clockDataSlice.actions;

export default clockDataSlice.reducer;
