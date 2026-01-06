import clockDataReducer, {
  clearClockData,
  updateCurrentClock,
  addClockToHistory,
  setClocks,
} from '../../store/slices/clockDataSlice';
import type { Clock } from '../../types/types';

describe('clockDataSlice', () => {
  const initialState = {
    currentClock: null,
    clockHistory: [],
    isClockedIn: false,
    lastClockIn: null,
    lastClockOut: null,
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const state = clockDataReducer(undefined, { type: 'unknown' });
      expect(state).toEqual(initialState);
    });
  });

  describe('clearClockData', () => {
    it('should clear all clock data', () => {
      const stateWithData = {
        currentClock: {
          userId: '123',
          arrival_time: '2024-01-01T09:00:00Z',
        },
        clockHistory: [
          { userId: '123', arrival_time: '2024-01-01T09:00:00Z', departure_time: '2024-01-01T17:00:00Z' },
        ],
        isClockedIn: true,
        lastClockIn: '2024-01-01T09:00:00Z',
        lastClockOut: '2024-01-01T17:00:00Z',
      };

      const state = clockDataReducer(stateWithData, clearClockData());

      expect(state.currentClock).toBeNull();
      expect(state.clockHistory).toEqual([]);
      expect(state.isClockedIn).toBe(false);
      expect(state.lastClockIn).toBeNull();
      expect(state.lastClockOut).toBeNull();
    });
  });

  describe('updateCurrentClock', () => {
    it('should update current clock when it exists', () => {
      const stateWithClock = {
        ...initialState,
        currentClock: {
          userId: '123',
          arrival_time: '2024-01-01T09:00:00Z',
        },
      };

      const state = clockDataReducer(
        stateWithClock,
        updateCurrentClock({ departure_time: '2024-01-01T17:00:00Z' })
      );

      expect(state.currentClock?.departure_time).toBe('2024-01-01T17:00:00Z');
      expect(state.currentClock?.arrival_time).toBe('2024-01-01T09:00:00Z');
    });

    it('should not update when current clock is null', () => {
      const state = clockDataReducer(
        initialState,
        updateCurrentClock({ departure_time: '2024-01-01T17:00:00Z' })
      );

      expect(state.currentClock).toBeNull();
    });
  });

  describe('addClockToHistory', () => {
    it('should add clock entry to history', () => {
      const newClock: Clock = {
        userId: '123',
        userFirstName: 'John',
        userLastName: 'Doe',
        arrival_time: '2024-01-01T09:00:00Z',
        departure_time: '2024-01-01T17:00:00Z',
      };

      const state = clockDataReducer(initialState, addClockToHistory(newClock));

      expect(state.clockHistory).toHaveLength(1);
      expect(state.clockHistory[0]).toEqual(newClock);
    });

    it('should add multiple clock entries to history', () => {
      const clock1: Clock = {
        userId: '123',
        arrival_time: '2024-01-01T09:00:00Z',
        departure_time: '2024-01-01T17:00:00Z',
      };

      const clock2: Clock = {
        userId: '123',
        arrival_time: '2024-01-02T09:00:00Z',
        departure_time: '2024-01-02T17:00:00Z',
      };

      const state1 = clockDataReducer(initialState, addClockToHistory(clock1));
      const state2 = clockDataReducer(state1, addClockToHistory(clock2));

      expect(state2.clockHistory).toHaveLength(2);
    });
  });

  describe('setClocks', () => {
    it('should set all clocks', () => {
      const clocks: Clock[] = [
        {
          userId: '123',
          arrival_time: '2024-01-01T09:00:00Z',
          departure_time: '2024-01-01T17:00:00Z',
        },
        {
          userId: '456',
          arrival_time: '2024-01-01T08:00:00Z',
          departure_time: '2024-01-01T16:00:00Z',
        },
      ];

      const state = clockDataReducer(initialState, setClocks(clocks));

      expect(state.clockHistory).toHaveLength(2);
      expect(state.clockHistory).toEqual(clocks);
    });

    it('should replace existing clock history', () => {
      const existingState = {
        ...initialState,
        clockHistory: [
          { userId: 'old', arrival_time: '2024-01-01T09:00:00Z' },
        ],
      };

      const newClocks: Clock[] = [
        { userId: 'new', arrival_time: '2024-01-02T09:00:00Z' },
      ];

      const state = clockDataReducer(existingState, setClocks(newClocks));

      expect(state.clockHistory).toHaveLength(1);
      expect(state.clockHistory[0].userId).toBe('new');
    });
  });
});
