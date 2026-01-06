import userDataReducer, {
  loginUser,
  logoutUser,
  setToken,
} from '../../store/slices/userDataSlice';
import type { UserDataState } from '../../types/types';

describe('userDataSlice', () => {
  const initialState: UserDataState = {
    user: {
      _id: null,
      firstName: null,
      lastName: null,
      email: null,
      phoneNumber: null,
      role: null,
    },
    isAuthenticated: false,
    token: null,
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const state = userDataReducer(undefined, { type: 'unknown' });
      expect(state).toEqual(initialState);
    });
  });

  describe('loginUser', () => {
    it('should set user data when logged in', () => {
      const payload = {
        user: {
          _id: '123',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
          phoneNumber: '1234567890',
          role: 'employee',
        },
        token: 'test-token',
        isAuthenticated: true,
      };

      const state = userDataReducer(initialState, loginUser(payload));

      expect(state.user._id).toBe('123');
      expect(state.user.firstName).toBe('John');
      expect(state.user.lastName).toBe('Doe');
      expect(state.user.email).toBe('john@example.com');
      expect(state.user.phoneNumber).toBe('1234567890');
      expect(state.user.role).toBe('employee');
      expect(state.isAuthenticated).toBe(true);
      expect(state.token).toBe('test-token');
    });

    it('should handle manager role', () => {
      const payload = {
        user: {
          _id: '456',
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane@example.com',
          phoneNumber: '0987654321',
          role: 'manager',
        },
        token: 'manager-token',
        isAuthenticated: true,
      };

      const state = userDataReducer(initialState, loginUser(payload));

      expect(state.user.role).toBe('manager');
      expect(state.isAuthenticated).toBe(true);
    });
  });

  describe('logoutUser', () => {
    it('should reset user data when logged out', () => {
      const loggedInState: UserDataState = {
        user: {
          _id: '123',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
          phoneNumber: '1234567890',
          role: 'employee',
        },
        isAuthenticated: true,
        token: 'test-token',
      };

      const state = userDataReducer(loggedInState, logoutUser());

      expect(state.user._id).toBeNull();
      expect(state.user.firstName).toBeNull();
      expect(state.user.lastName).toBeNull();
      expect(state.user.email).toBeNull();
      expect(state.user.phoneNumber).toBeNull();
      expect(state.user.role).toBeNull();
      expect(state.isAuthenticated).toBe(false);
      expect(state.token).toBeNull();
    });
  });

  describe('setToken', () => {
    it('should set the token', () => {
      const state = userDataReducer(initialState, setToken('new-token'));
      expect(state.token).toBe('new-token');
    });

    it('should update existing token', () => {
      const stateWithToken: UserDataState = {
        ...initialState,
        token: 'old-token',
      };

      const state = userDataReducer(stateWithToken, setToken('updated-token'));
      expect(state.token).toBe('updated-token');
    });
  });
});
