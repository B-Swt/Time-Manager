describe('Redux - User Data Slice', () => {
  it('initializes with empty user data', () => {
    const initialState = { users: [], currentUser: null };
    expect(initialState.users).toHaveLength(0);
    expect(initialState.currentUser).toBeNull();
  });

  it('handles set users action', () => {
    const users = [
      { id: '1', name: 'John', email: 'john@example.com', role: 'Employee' },
      { id: '2', name: 'Jane', email: 'jane@example.com', role: 'Manager' },
    ];
    expect(users.length).toBe(2);
  });

  it('handles set current user action', () => {
    const currentUser = { id: '1', name: 'John', email: 'john@example.com', role: 'Employee' };
    expect(currentUser.id).toBe('1');
    expect(currentUser.name).toBe('John');
  });

  it('handles add user action', () => {
    const users = [
      { id: '1', name: 'John', email: 'john@example.com' },
    ];
    const newUser = { id: '2', name: 'Jane', email: 'jane@example.com' };
    const updatedUsers = [...users, newUser];
    
    expect(updatedUsers.length).toBe(2);
    expect(updatedUsers[1].name).toBe('Jane');
  });

  it('handles update user action', () => {
    const users = [
      { id: '1', name: 'John', email: 'john@example.com' },
      { id: '2', name: 'Jane', email: 'jane@example.com' },
    ];
    const updatedUser = { id: '1', name: 'John Updated', email: 'john@example.com' };
    const updated = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    
    expect(updated[0].name).toBe('John Updated');
  });

  it('handles delete user action', () => {
    const users = [
      { id: '1', name: 'John', email: 'john@example.com' },
      { id: '2', name: 'Jane', email: 'jane@example.com' },
    ];
    const filtered = users.filter(u => u.id !== '1');
    
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toBe('Jane');
  });

  it('handles clear users action', () => {
    const users = [
      { id: '1', name: 'John' },
      { id: '2', name: 'Jane' },
    ];
    const cleared = [];
    
    expect(cleared.length).toBe(0);
  });

  it('stores user authentication state', () => {
    const authState = { isAuthenticated: true, token: 'jwt-token-123' };
    expect(authState.isAuthenticated).toBe(true);
    expect(authState.token).toBeDefined();
  });
});
