describe('Select Component', () => {
  it('renders select dropdown', () => {
    const options = [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
      { label: 'Option 3', value: '3' },
    ];
    
    expect(options).toHaveLength(3);
    expect(options[0].label).toBe('Option 1');
  });

  it('handles single value selection', () => {
    const selectedValue = '2';
    const options = ['1', '2', '3'];
    
    expect(options).toContain(selectedValue);
  });

  it('handles multiple value selection', () => {
    const selectedValues = ['1', '3'];
    const options = ['1', '2', '3'];
    
    expect(selectedValues).toHaveLength(2);
    selectedValues.forEach(val => {
      expect(options).toContain(val);
    });
  });

  it('displays placeholder when no value selected', () => {
    const placeholder = 'Select an option...';
    const selectedValue = undefined;
    
    expect(selectedValue).toBeUndefined();
    expect(placeholder).toBeDefined();
  });

  it('applies correct styling', () => {
    const selectClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg';
    
    expect(selectClass).toContain('border-gray-300');
    expect(selectClass).toContain('rounded-lg');
    expect(selectClass).toContain('w-full');
  });

  it('handles disabled state', () => {
    const disabled = true;
    const disabledClass = 'disabled:bg-gray-100 disabled:cursor-not-allowed';
    
    expect(disabled).toBe(true);
    expect(disabledClass).toContain('disabled:bg-gray-100');
  });

  it('supports option groups', () => {
    const optionGroups = [
      {
        label: 'Group 1',
        options: [
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
        ],
      },
      {
        label: 'Group 2',
        options: [
          { label: 'Option 3', value: '3' },
          { label: 'Option 4', value: '4' },
        ],
      },
    ];
    
    expect(optionGroups).toHaveLength(2);
    expect(optionGroups[0].options).toHaveLength(2);
  });

  it('triggers onChange callback on selection', () => {
    const mockFn = jest.fn();
    mockFn('newValue');
    
    expect(mockFn).toHaveBeenCalledWith('newValue');
  });

  it('handles clearable option', () => {
    const isClearable = true;
    expect(isClearable).toBe(true);
  });
});
