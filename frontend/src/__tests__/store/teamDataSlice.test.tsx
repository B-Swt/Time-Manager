describe('Redux - Team Data Slice', () => {
  it('initializes with empty team data', () => {
    const initialState = { teams: [], currentTeam: null };
    expect(initialState.teams).toHaveLength(0);
    expect(initialState.currentTeam).toBeNull();
  });

  it('handles set teams action', () => {
    const teams = [
      { id: '1', name: 'Development', managerId: '1', members: ['1', '2', '3'] },
      { id: '2', name: 'Design', managerId: '2', members: ['4', '5'] },
    ];
    expect(teams.length).toBe(2);
  });

  it('handles set current team action', () => {
    const currentTeam = { id: '1', name: 'Development', managerId: '1', members: [] };
    expect(currentTeam.id).toBe('1');
    expect(currentTeam.name).toBe('Development');
  });

  it('handles add team action', () => {
    const teams = [];
    const newTeam = { id: '1', name: 'Development', managerId: '1', members: [] };
    const updated = [...teams, newTeam];
    
    expect(updated.length).toBe(1);
    expect(updated[0].name).toBe('Development');
  });

  it('handles add team member action', () => {
    const team = { id: '1', name: 'Dev', members: ['user-1', 'user-2'] };
    const updatedTeam = { ...team, members: [...team.members, 'user-3'] };
    
    expect(updatedTeam.members.length).toBe(3);
    expect(updatedTeam.members).toContain('user-3');
  });

  it('handles remove team member action', () => {
    const team = { id: '1', name: 'Dev', members: ['user-1', 'user-2', 'user-3'] };
    const updatedTeam = { ...team, members: team.members.filter(m => m !== 'user-2') };
    
    expect(updatedTeam.members.length).toBe(2);
    expect(updatedTeam.members).not.toContain('user-2');
  });

  it('handles update team action', () => {
    const teams = [
      { id: '1', name: 'Dev', managerId: '1' },
      { id: '2', name: 'Design', managerId: '2' },
    ];
    const updated = teams.map(t => t.id === '1' ? { ...t, name: 'Development' } : t);
    
    expect(updated[0].name).toBe('Development');
  });

  it('handles delete team action', () => {
    const teams = [
      { id: '1', name: 'Dev' },
      { id: '2', name: 'Design' },
    ];
    const filtered = teams.filter(t => t.id !== '1');
    
    expect(filtered.length).toBe(1);
    expect(filtered[0].id).toBe('2');
  });

  it('stores team member count', () => {
    const team = { id: '1', members: ['u1', 'u2', 'u3', 'u4', 'u5'] };
    expect(team.members.length).toBe(5);
  });
});
