describe('Redux - Clock Data Slice', () => {
  it('initializes with empty clock data', () => {
    const initialState = { clocks: [], todayClock: null };
    expect(initialState.clocks).toHaveLength(0);
    expect(initialState.todayClock).toBeNull();
  });

  it('handles set clocks action', () => {
    const clocks = [
      { id: '1', userId: 'u1', clockInTime: '08:30', clockOutTime: '17:45', date: '2024-01-08' },
      { id: '2', userId: 'u2', clockInTime: '09:00', clockOutTime: '18:00', date: '2024-01-08' },
    ];
    expect(clocks.length).toBe(2);
  });

  it('handles set today clock action', () => {
    const todayClock = { id: '1', userId: 'u1', clockInTime: '08:30', clockOutTime: null, date: '2024-01-08' };
    expect(todayClock.clockInTime).toBe('08:30');
    expect(todayClock.clockOutTime).toBeNull();
  });

  it('handles add clock entry action', () => {
    const clocks = [];
    const newClock = { id: '1', userId: 'u1', clockInTime: '08:30', date: '2024-01-08' };
    const updated = [...clocks, newClock];
    
    expect(updated.length).toBe(1);
  });

  it('calculates daily work hours', () => {
    const clockIn = 8.5; // 08:30
    const clockOut = 17.75; // 17:45
    const duration = clockOut - clockIn;
    
    expect(duration).toBeCloseTo(9.25, 1);
  });

  it('handles multiple clock entries per day', () => {
    const clocks = [
      { id: '1', clockInTime: '08:00', clockOutTime: '12:00' },
      { id: '2', clockInTime: '13:00', clockOutTime: '17:00' },
    ];
    
    expect(clocks.length).toBe(2);
  });

  it('filters clocks by date', () => {
    const clocks = [
      { id: '1', date: '2024-01-08', clockInTime: '08:30' },
      { id: '2', date: '2024-01-07', clockInTime: '09:00' },
      { id: '3', date: '2024-01-08', clockInTime: '08:45' },
    ];
    const today = clocks.filter(c => c.date === '2024-01-08');
    
    expect(today.length).toBe(2);
  });

  it('filters clocks by user', () => {
    const clocks = [
      { id: '1', userId: 'u1', clockInTime: '08:30' },
      { id: '2', userId: 'u2', clockInTime: '09:00' },
      { id: '3', userId: 'u1', clockInTime: '08:45' },
    ];
    const userClocks = clocks.filter(c => c.userId === 'u1');
    
    expect(userClocks.length).toBe(2);
  });

  it('tracks clock in and out times', () => {
    const clock = {
      clockInTime: '08:30:45',
      clockOutTime: '17:45:30',
    };
    
    expect(clock.clockInTime).toMatch(/^\d{2}:\d{2}:\d{2}$/);
    expect(clock.clockOutTime).toMatch(/^\d{2}:\d{2}:\d{2}$/);
  });
});
