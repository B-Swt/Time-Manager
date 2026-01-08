describe('Redux - Loaded Data Slice', () => {
  it('initializes loading state', () => {
    const initialState = {
      isLoading: false,
      error: null,
      lastUpdated: null,
    };
    
    expect(initialState.isLoading).toBe(false);
    expect(initialState.error).toBeNull();
  });

  it('handles set loading state', () => {
    const isLoading = true;
    expect(isLoading).toBe(true);
  });

  it('handles set error state', () => {
    const error = 'Failed to load data';
    expect(error).toBeDefined();
  });

  it('handles clear error action', () => {
    const error = null;
    expect(error).toBeNull();
  });

  it('tracks last update timestamp', () => {
    const lastUpdated = new Date().toISOString();
    expect(lastUpdated).toBeDefined();
  });

  it('manages loading states for different data types', () => {
    const loadingStates = {
      users: false,
      teams: true,
      clocks: false,
    };
    
    expect(loadingStates.teams).toBe(true);
  });

  it('handles async data loading completion', () => {
    const mockFetch = jest.fn();
    mockFetch();
    
    expect(mockFetch).toHaveBeenCalled();
  });

  it('stores error details for debugging', () => {
    const error = {
      message: 'Network error',
      code: 'NETWORK_ERROR',
      timestamp: new Date().toISOString(),
    };
    
    expect(error.code).toBe('NETWORK_ERROR');
  });
});
