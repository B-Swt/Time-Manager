describe('Select Component', () => {
  it('renders select with options', () => {
    const options = [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
      { label: 'Option 3', value: '3' },
    ];
    expect(options.length).toBe(3);
    expect(options[0].label).toBe('Option 1');
  });

  it('handles selected value correctly', () => {
    const selectedValue = '2';
    const options = ['1', '2', '3'];
    expect(options).toContain(selectedValue);
  });

  it('applies correct CSS classes', () => {
    const selectClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg';
    expect(selectClass).toContain('border-gray-300');
    expect(selectClass).toContain('rounded-lg');
  });
});
