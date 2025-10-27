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
    // Action to clock in (start work)
    clockIn: (state, action: PayloadAction<Clock>) => {
      state.currentClock = action.payload;
      state.isClockedIn = true;
      state.lastClockIn = action.payload.arrival_time;
    },

    // Action to clock out (end work)
    clockOut: (state, action: PayloadAction<Clock>) => {
      if (state.currentClock) {
        state.currentClock.departure_time = action.payload.departure_time;
        state.clockHistory.push(state.currentClock);
      }
      state.isClockedIn = false;
      state.lastClockOut = action.payload.departure_time;
      state.currentClock = null;
    },

    // Action to set the clock history
    setClockHistory: (state, action: PayloadAction<Clock[]>) => {
      state.clockHistory = action.payload;
      
      // Check if the user is currently clocked in
      const activeClock = action.payload.find(
        (clock) => !clock.departure_time || clock.departure_time === ""
      );
      
      if (activeClock) {
        state.currentClock = activeClock;
        state.isClockedIn = true;
        state.lastClockIn = activeClock.arrival_time;
      }
    },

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
  },
});

export const {
  clockIn,
  clockOut,
  setClockHistory,
  clearClockData,
  updateCurrentClock,
  addClockToHistory,
} = clockDataSlice.actions;

export default clockDataSlice.reducer;
