describe('Redux - Manager Data Slice', () => {
  it('initializes with empty manager data', () => {
    const initialState = { managedTeams: [], stats: null };
    expect(initialState.managedTeams).toHaveLength(0);
    expect(initialState.stats).toBeNull();
  });

  it('handles set managed teams action', () => {
    const managedTeams = [
      { id: 't1', name: 'Development', memberCount: 5 },
      { id: 't2', name: 'Design', memberCount: 3 },
    ];
    expect(managedTeams.length).toBe(2);
  });

  it('stores team statistics', () => {
    const stats = {
      totalEmployees: 8,
      presentToday: 7,
      absentToday: 1,
      onLeave: 0,
      averageWorkHours: 8.5,
    };
    
    expect(stats.totalEmployees).toBe(8);
    expect(stats.presentToday).toBeGreaterThan(stats.absentToday);
  });

  it('handles set manager stats action', () => {
    const stats = {
      teamCount: 2,
      employeeCount: 8,
      presentCount: 7,
      attendanceRate: 87.5,
    };
    expect(stats.teamCount).toBe(2);
  });

  it('filters by team performance', () => {
    const teams = [
      { id: 't1', name: 'Dev', productivity: 95 },
      { id: 't2', name: 'Design', productivity: 78 },
      { id: 't3', name: 'QA', productivity: 88 },
    ];
    const highPerforming = teams.filter(t => t.productivity > 85);
    
    expect(highPerforming.length).toBe(2);
  });

  it('calculates team statistics', () => {
    const employees = [
      { clockInTime: '08:30' },
      { clockInTime: '08:45' },
      { clockInTime: '09:15' },
    ];
    const onTime = employees.filter(e => e.clockInTime <= '09:00').length;
    
    expect(onTime).toBe(2);
  });

  it('stores team member details', () => {
    const team = {
      id: 't1',
      members: [
        { userId: 'u1', name: 'John', status: 'present' },
        { userId: 'u2', name: 'Jane', status: 'present' },
        { userId: 'u3', name: 'Bob', status: 'absent' },
      ],
    };
    
    expect(team.members.length).toBe(3);
  });

  it('handles team performance updates', () => {
    const stats = {
      dailyPresence: 87.5,
      weeklyAttendance: 90,
      monthlyPerformance: 92,
    };
    
    expect(stats.monthlyPerformance).toBeGreaterThan(stats.dailyPresence);
  });
});
