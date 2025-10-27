import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Teams, User } from "../../types/types";

interface TeamDataState {
  currentTeam: Teams | null;
  teamMembers: User[];
  isTeamLoaded: boolean;
}

const initialState: TeamDataState = {
  currentTeam: null,
  teamMembers: [],
  isTeamLoaded: false,
};

const teamDataSlice = createSlice({
  name: "teamData",
  initialState,
  reducers: {
    // Action to set the current team
    setCurrentTeam: (state, action: PayloadAction<Teams>) => {
      state.currentTeam = action.payload;
      state.isTeamLoaded = true;
    },

    // Action to clear the current team
    clearCurrentTeam: (state) => {
      state.currentTeam = null;
      state.teamMembers = [];
      state.isTeamLoaded = false;
    },

    // Action to update the current team information
    updateCurrentTeam: (state, action: PayloadAction<Partial<Teams>>) => {
      if (state.currentTeam) {
        state.currentTeam = { ...state.currentTeam, ...action.payload };
      }
    },

    // Action to set the members of the current team
    setTeamMembers: (state, action: PayloadAction<User[]>) => {
      state.teamMembers = action.payload;
    },

    // Action to add a member to the current team
    addTeamMember: (state, action: PayloadAction<User>) => {
      state.teamMembers.push(action.payload);
    },

    // Action to remove a member from the current team
    removeTeamMember: (state, action: PayloadAction<string>) => {
      state.teamMembers = state.teamMembers.filter(
        (member) => member._id !== action.payload
      );
    },
  },
});

export const {
  setCurrentTeam,
  clearCurrentTeam,
  updateCurrentTeam,
  setTeamMembers,
  addTeamMember,
  removeTeamMember,
} = teamDataSlice.actions;

export default teamDataSlice.reducer;
