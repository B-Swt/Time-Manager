import teamDataReducer, {
  setCurrentTeam,
  clearCurrentTeam,
  updateCurrentTeam,
  setTeamMembers,
  addTeamMember,
  removeTeamMember,
} from '../../store/slices/teamDataSlice';
import type { Teams, User } from '../../types/types';

describe('teamDataSlice', () => {
  const initialState = {
    currentTeam: null,
    teamMembers: [],
    isTeamLoaded: false,
  };

  const sampleTeam: Teams = {
    _id: 't1',
    name: 'Team Alpha',
    description: 'Alpha team description',
    manager: 'm1',
    members: ['u1', 'u2'],
  };

  const sampleUser: User = {
    _id: 'u1',
    firstName: 'John',
    lastName: 'Doe',
    role: 'employee',
    email: 'john@example.com',
    phoneNumber: '1234567890',
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const state = teamDataReducer(undefined, { type: 'unknown' });
      expect(state).toEqual(initialState);
    });
  });

  describe('setCurrentTeam', () => {
    it('should set the current team', () => {
      const state = teamDataReducer(initialState, setCurrentTeam(sampleTeam));

      expect(state.currentTeam).toEqual(sampleTeam);
      expect(state.isTeamLoaded).toBe(true);
    });

    it('should replace existing team', () => {
      const existingState = {
        ...initialState,
        currentTeam: { ...sampleTeam, name: 'Old Team' },
        isTeamLoaded: true,
      };

      const newTeam: Teams = { ...sampleTeam, name: 'New Team' };
      const state = teamDataReducer(existingState, setCurrentTeam(newTeam));

      expect(state.currentTeam?.name).toBe('New Team');
    });
  });

  describe('clearCurrentTeam', () => {
    it('should clear all team data', () => {
      const stateWithData = {
        currentTeam: sampleTeam,
        teamMembers: [sampleUser],
        isTeamLoaded: true,
      };

      const state = teamDataReducer(stateWithData, clearCurrentTeam());

      expect(state.currentTeam).toBeNull();
      expect(state.teamMembers).toEqual([]);
      expect(state.isTeamLoaded).toBe(false);
    });
  });

  describe('updateCurrentTeam', () => {
    it('should update current team when it exists', () => {
      const stateWithTeam = {
        ...initialState,
        currentTeam: sampleTeam,
      };

      const state = teamDataReducer(
        stateWithTeam,
        updateCurrentTeam({ name: 'Updated Team Name', description: 'New description' })
      );

      expect(state.currentTeam?.name).toBe('Updated Team Name');
      expect(state.currentTeam?.description).toBe('New description');
      expect(state.currentTeam?._id).toBe(sampleTeam._id);
    });

    it('should not update when current team is null', () => {
      const state = teamDataReducer(
        initialState,
        updateCurrentTeam({ name: 'New Name' })
      );

      expect(state.currentTeam).toBeNull();
    });
  });

  describe('setTeamMembers', () => {
    it('should set team members', () => {
      const members: User[] = [
        sampleUser,
        { ...sampleUser, _id: 'u2', firstName: 'Jane' },
      ];

      const state = teamDataReducer(initialState, setTeamMembers(members));

      expect(state.teamMembers).toHaveLength(2);
      expect(state.teamMembers[0].firstName).toBe('John');
      expect(state.teamMembers[1].firstName).toBe('Jane');
    });

    it('should replace existing team members', () => {
      const existingState = {
        ...initialState,
        teamMembers: [sampleUser],
      };

      const newMembers: User[] = [
        { ...sampleUser, _id: 'u3', firstName: 'New' },
      ];

      const state = teamDataReducer(existingState, setTeamMembers(newMembers));

      expect(state.teamMembers).toHaveLength(1);
      expect(state.teamMembers[0].firstName).toBe('New');
    });
  });

  describe('addTeamMember', () => {
    it('should add a member to team', () => {
      const state = teamDataReducer(initialState, addTeamMember(sampleUser));

      expect(state.teamMembers).toHaveLength(1);
      expect(state.teamMembers[0]).toEqual(sampleUser);
    });

    it('should add multiple members', () => {
      const user2: User = { ...sampleUser, _id: 'u2', firstName: 'Jane' };

      const state1 = teamDataReducer(initialState, addTeamMember(sampleUser));
      const state2 = teamDataReducer(state1, addTeamMember(user2));

      expect(state2.teamMembers).toHaveLength(2);
    });
  });

  describe('removeTeamMember', () => {
    it('should remove a member from team', () => {
      const stateWithMembers = {
        ...initialState,
        teamMembers: [
          sampleUser,
          { ...sampleUser, _id: 'u2', firstName: 'Jane' },
        ],
      };

      const state = teamDataReducer(stateWithMembers, removeTeamMember('u1'));

      expect(state.teamMembers).toHaveLength(1);
      expect(state.teamMembers[0]._id).toBe('u2');
    });

    it('should not remove if member not found', () => {
      const stateWithMembers = {
        ...initialState,
        teamMembers: [sampleUser],
      };

      const state = teamDataReducer(stateWithMembers, removeTeamMember('nonexistent'));

      expect(state.teamMembers).toHaveLength(1);
    });

    it('should result in empty array when removing last member', () => {
      const stateWithMember = {
        ...initialState,
        teamMembers: [sampleUser],
      };

      const state = teamDataReducer(stateWithMember, removeTeamMember('u1'));

      expect(state.teamMembers).toHaveLength(0);
    });
  });
});
