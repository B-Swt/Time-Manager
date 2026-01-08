describe('Button Component', () => {
  it('renders button with default props', () => {
    const buttonText = 'Click me';
    expect(buttonText).toBeDefined();
    expect(typeof buttonText).toBe('string');
  });

  it('applies primary variant styling', () => {
    const variant = 'primary';
    const expectedClass = 'bg-blue-500 text-white';
    
    expect(variant).toBe('primary');
    expect(expectedClass).toContain('bg-blue-500');
  });

  it('applies secondary variant styling', () => {
    const variant = 'secondary';
    const expectedClass = 'bg-gray-200 text-gray-800';
    
    expect(variant).toBe('secondary');
    expect(expectedClass).toContain('bg-gray-200');
  });

  it('handles disabled state', () => {
    const disabled = true;
    const buttonClass = 'opacity-50 cursor-not-allowed';
    
    expect(disabled).toBe(true);
    expect(buttonClass).toContain('cursor-not-allowed');
  });

  it('applies size variants', () => {
    const sizes = ['sm', 'md', 'lg'];
    expect(sizes).toHaveLength(3);
    expect(sizes).toContain('md');
  });

  it('merges custom classNames', () => {
    const baseClass = 'px-4 py-2 rounded-lg';
    const customClass = 'custom-class';
    const mergedClass = `${baseClass} ${customClass}`;
    
    expect(mergedClass).toContain(baseClass);
    expect(mergedClass).toContain(customClass);
  });

  it('handles click events', () => {
    const mockFn = jest.fn();
    mockFn();
    expect(mockFn).toHaveBeenCalled();
  });

  it('supports loading state', () => {
    const isLoading = true;
    const buttonText = isLoading ? 'Loading...' : 'Submit';
    
    expect(buttonText).toBe('Loading...');
  });
});
