import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { jest } from '@jest/globals';
import { Select } from '../../components/ui/select';

describe('Select Component', () => {
  const mockOnChange = jest.fn();
  const defaultOptions = [
    { id: '1', label: 'Option 1', value: 'option1' },
    { id: '2', label: 'Option 2', value: 'option2' },
    { id: '3', label: 'Option 3', value: 'option3' },
  ];

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('renders with placeholder', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange} 
        placeholder="Select an option"
      />
    );
    expect(screen.getByText('Select an option')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange}
      />
    );
    
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  it('calls onChange with correct value when option is selected', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange}
      />
    );
    
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'option2' } });
    
    expect(mockOnChange).toHaveBeenCalledWith('option2');
  });

  it('shows selected value', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange}
        value="option1"
      />
    );
    
    expect(screen.getByRole('combobox')).toHaveValue('option1');
  });

  it('is disabled when disabled prop is true', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange}
        disabled={true}
      />
    );
    
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('applies custom className', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange}
        className="custom-select"
      />
    );
    
    expect(screen.getByRole('combobox')).toHaveClass('custom-select');
  });

  it('uses default placeholder when none provided', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange}
      />
    );
    
    expect(screen.getByText('Sélectionner une option')).toBeInTheDocument();
  });

  it('renders with empty options array', () => {
    render(
      <Select 
        options={[]} 
        onChange={mockOnChange}
      />
    );
    
    const select = screen.getByRole('combobox');
    // Should only have the placeholder option
    expect(select.querySelectorAll('option').length).toBe(1);
  });

  it('has disabled placeholder option', () => {
    render(
      <Select 
        options={defaultOptions} 
        onChange={mockOnChange}
        placeholder="Choose..."
      />
    );
    
    const placeholderOption = screen.getByText('Choose...');
    expect(placeholderOption).toHaveAttribute('disabled');
  });
});
