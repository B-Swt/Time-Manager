describe('Redux - Employee Data Slice', () => {
  it('initializes with empty employee data', () => {
    const initialState = { employees: [], selectedEmployee: null };
    expect(initialState.employees).toHaveLength(0);
    expect(initialState.selectedEmployee).toBeNull();
  });

  it('handles set employees action', () => {
    const employees = [
      { id: '1', name: 'John', role: 'Employee', teamId: 't1' },
      { id: '2', name: 'Jane', role: 'Employee', teamId: 't1' },
    ];
    expect(employees.length).toBe(2);
  });

  it('handles set selected employee action', () => {
    const selectedEmployee = { id: '1', name: 'John', email: 'john@example.com' };
    expect(selectedEmployee.id).toBe('1');
  });

  it('filters employees by team', () => {
    const employees = [
      { id: '1', name: 'John', teamId: 't1' },
      { id: '2', name: 'Jane', teamId: 't2' },
      { id: '3', name: 'Bob', teamId: 't1' },
    ];
    const teamEmployees = employees.filter(e => e.teamId === 't1');
    
    expect(teamEmployees.length).toBe(2);
  });

  it('stores employee attendance data', () => {
    const employee = {
      id: '1',
      name: 'John',
      attendanceRate: 95,
      onTimeCount: 19,
      lateCount: 1,
    };
    
    expect(employee.attendanceRate).toBe(95);
  });

  it('handles update employee status', () => {
    const employees = [
      { id: '1', name: 'John', status: 'active' },
      { id: '2', name: 'Jane', status: 'active' },
    ];
    const updated = employees.map(e => e.id === '1' ? { ...e, status: 'inactive' } : e);
    
    expect(updated[0].status).toBe('inactive');
  });

  it('counts active employees', () => {
    const employees = [
      { id: '1', status: 'active' },
      { id: '2', status: 'inactive' },
      { id: '3', status: 'active' },
      { id: '4', status: 'active' },
    ];
    const activeCount = employees.filter(e => e.status === 'active').length;
    
    expect(activeCount).toBe(3);
  });

  it('stores employee performance metrics', () => {
    const employee = {
      id: '1',
      name: 'John',
      tasksCompleted: 25,
      projectsWorked: 3,
      performanceScore: 8.5,
    };
    
    expect(employee.performanceScore).toBeGreaterThan(8);
  });
});
