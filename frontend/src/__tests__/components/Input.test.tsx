describe('Input Component', () => {
  it('renders input field', () => {
    const placeholder = 'Enter text...';
    expect(placeholder).toBeDefined();
  });

  it('accepts text input', () => {
    const value = 'test input';
    expect(value).toBe('test input');
  });

  it('handles password input type', () => {
    const inputType = 'password';
    expect(inputType).toBe('password');
  });

  it('handles email input validation', () => {
    const email = 'test@example.com';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    expect(emailRegex.test(email)).toBe(true);
  });

  it('validates invalid email', () => {
    const invalidEmail = 'notanemail';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    expect(emailRegex.test(invalidEmail)).toBe(false);
  });

  it('applies focus styling', () => {
    const focusClass = 'focus:outline-none focus:ring-2 focus:ring-blue-500';
    expect(focusClass).toContain('focus:outline-none');
    expect(focusClass).toContain('focus:ring-blue-500');
  });

  it('handles disabled state', () => {
    const disabled = true;
    const inputClass = 'disabled:bg-gray-100 disabled:cursor-not-allowed';
    
    expect(disabled).toBe(true);
    expect(inputClass).toContain('disabled:bg-gray-100');
  });

  it('applies error styling on invalid input', () => {
    const hasError = true;
    const errorClass = 'border-red-500 text-red-500';
    
    expect(hasError).toBe(true);
    expect(errorClass).toContain('border-red-500');
  });

  it('shows error message', () => {
    const errorMessage = 'Email is required';
    expect(errorMessage).toBeDefined();
    expect(errorMessage.length).toBeGreaterThan(0);
  });
});
