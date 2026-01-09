import loadedDataReducer, {
  setUsers,
  setManagers,
  setEmployees,
  setTeams,
} from '../../store/slices/loadedDataSlice';
import type { User, Teams } from '../../types/types';

describe('loadedDataSlice', () => {
  const initialState = {
    detail: {
      users: [],
      teams: [],
      managers: [],
      employees: [],
      kpis: null,
    },
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const state = loadedDataReducer(undefined, { type: 'unknown' });
      expect(state).toEqual(initialState);
    });
  });

  describe('setUsers', () => {
    it('should set users array', () => {
      const users: User[] = [
        {
          _id: '1',
          firstName: 'John',
          lastName: 'Doe',
          role: 'employee',
          email: 'john@example.com',
          phoneNumber: '1234567890',
        },
        {
          _id: '2',
          firstName: 'Jane',
          lastName: 'Smith',
          role: 'manager',
          email: 'jane@example.com',
          phoneNumber: '0987654321',
        },
      ];

      const state = loadedDataReducer(initialState, setUsers(users));

      expect(state.detail.users).toHaveLength(2);
      expect(state.detail.users[0].firstName).toBe('John');
      expect(state.detail.users[1].firstName).toBe('Jane');
    });

    it('should replace existing users', () => {
      const existingState = {
        detail: {
          users: [
            {
              _id: '0',
              firstName: 'Old',
              lastName: 'User',
              role: 'employee',
              email: 'old@example.com',
              phoneNumber: '000',
            },
          ],
          teams: [],
          managers: [],
          employees: [],
          kpis: null,
        },
      };

      const newUsers: User[] = [
        {
          _id: '1',
          firstName: 'New',
          lastName: 'User',
          role: 'employee',
          email: 'new@example.com',
          phoneNumber: '111',
        },
      ];

      const state = loadedDataReducer(existingState, setUsers(newUsers));

      expect(state.detail.users).toHaveLength(1);
      expect(state.detail.users[0].firstName).toBe('New');
    });
  });

  describe('setManagers', () => {
    it('should filter and set only managers from users', () => {
      const stateWithUsers = {
        detail: {
          users: [
            {
              _id: '1',
              firstName: 'Employee',
              lastName: 'One',
              role: 'employee',
              email: 'emp@example.com',
              phoneNumber: '111',
            },
            {
              _id: '2',
              firstName: 'Manager',
              lastName: 'One',
              role: 'manager',
              email: 'mgr@example.com',
              phoneNumber: '222',
            },
            {
              _id: '3',
              firstName: 'Manager',
              lastName: 'Two',
              role: 'manager',
              email: 'mgr2@example.com',
              phoneNumber: '333',
            },
          ],
          teams: [],
          managers: [],
          employees: [],
          kpis: null,
        },
      };

      const state = loadedDataReducer(stateWithUsers, setManagers());

      expect(state.detail.managers).toHaveLength(2);
      expect(state.detail.managers[0].role).toBe('manager');
      expect(state.detail.managers[1].role).toBe('manager');
    });

    it('should return empty array when no managers exist', () => {
      const stateWithOnlyEmployees = {
        detail: {
          users: [
            {
              _id: '1',
              firstName: 'Employee',
              lastName: 'One',
              role: 'employee',
              email: 'emp@example.com',
              phoneNumber: '111',
            },
          ],
          teams: [],
          managers: [],
          employees: [],
          kpis: null,
        },
      };

      const state = loadedDataReducer(stateWithOnlyEmployees, setManagers());

      expect(state.detail.managers).toHaveLength(0);
    });
  });

  describe('setEmployees', () => {
    it('should filter and set only employees from users', () => {
      const stateWithUsers = {
        detail: {
          users: [
            {
              _id: '1',
              firstName: 'Employee',
              lastName: 'One',
              role: 'employee',
              email: 'emp@example.com',
              phoneNumber: '111',
            },
            {
              _id: '2',
              firstName: 'Manager',
              lastName: 'One',
              role: 'manager',
              email: 'mgr@example.com',
              phoneNumber: '222',
            },
            {
              _id: '3',
              firstName: 'Employee',
              lastName: 'Two',
              role: 'employee',
              email: 'emp2@example.com',
              phoneNumber: '333',
            },
          ],
          teams: [],
          managers: [],
          employees: [],
          kpis: null,
        },
      };

      const state = loadedDataReducer(stateWithUsers, setEmployees());

      expect(state.detail.employees).toHaveLength(2);
      expect(state.detail.employees[0].role).toBe('employee');
      expect(state.detail.employees[1].role).toBe('employee');
    });
  });

  describe('setTeams', () => {
    it('should set teams array', () => {
      const teams: Teams[] = [
        {
          _id: 't1',
          name: 'Team Alpha',
          description: 'Alpha team',
          manager: 'm1',
          members: ['e1', 'e2'],
        },
        {
          _id: 't2',
          name: 'Team Beta',
          description: 'Beta team',
          manager: 'm2',
          members: ['e3', 'e4'],
        },
      ];

      const state = loadedDataReducer(initialState, setTeams(teams));

      expect(state.detail.teams).toHaveLength(2);
      expect(state.detail.teams[0].name).toBe('Team Alpha');
      expect(state.detail.teams[1].name).toBe('Team Beta');
    });

    it('should replace existing teams', () => {
      const existingState = {
        detail: {
          users: [],
          teams: [
            {
              _id: 'old',
              name: 'Old Team',
              description: 'old',
              manager: 'm0',
              members: [],
            },
          ],
          managers: [],
          employees: [],
          kpis: null,
        },
      };

      const newTeams: Teams[] = [
        {
          _id: 'new',
          name: 'New Team',
          description: 'new',
          manager: 'm1',
          members: ['e1'],
        },
      ];

      const state = loadedDataReducer(existingState, setTeams(newTeams));

      expect(state.detail.teams).toHaveLength(1);
      expect(state.detail.teams[0].name).toBe('New Team');
    });
  });
});
