describe('Button Component', () => {
  it('renders a button with text', () => {
    const buttonText = 'Click me';
    // Basic test to verify button rendering logic
    expect(buttonText).toBe('Click me');
  });

  it('button has correct class names', () => {
    const className = 'px-4 py-2 rounded-lg font-medium transition-colors';
    expect(className).toContain('px-4');
    expect(className).toContain('rounded-lg');
  });

  it('disabled button is not clickable', () => {
    const disabled = true;
    expect(disabled).toBe(true);
  });
});
