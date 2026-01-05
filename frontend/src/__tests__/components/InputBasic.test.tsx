import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { jest } from '@jest/globals';
import { InputBasic } from '../../components/ui/inputBasic';

describe('InputBasic Component', () => {
  const mockSetValue = jest.fn();

  beforeEach(() => {
    mockSetValue.mockClear();
  });

  it('renders with label text', () => {
    render(
      <InputBasic 
        text="Username" 
        value="" 
        setValue={mockSetValue} 
      />
    );
    expect(screen.getByText('Username')).toBeInTheDocument();
  });

  it('renders with initial value', () => {
    render(
      <InputBasic 
        text="Email" 
        value="test@example.com" 
        setValue={mockSetValue} 
      />
    );
    expect(screen.getByRole('textbox')).toHaveValue('test@example.com');
  });

  it('renders with placeholder', () => {
    render(
      <InputBasic 
        text="Name" 
        value="" 
        setValue={mockSetValue} 
        placeholder="Enter your name" 
      />
    );
    expect(screen.getByPlaceholderText('Enter your name')).toBeInTheDocument();
  });

  it('calls setValue when input changes', () => {
    render(
      <InputBasic 
        text="Name" 
        value="" 
        setValue={mockSetValue} 
      />
    );
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'John' } });
    
    expect(mockSetValue).toHaveBeenCalledWith('John');
  });

  it('applies standard width by default', () => {
    render(
      <InputBasic 
        text="Standard" 
        value="" 
        setValue={mockSetValue} 
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input.style.width).toBe('400px');
  });

  it('applies xl width when xl prop is true', () => {
    render(
      <InputBasic 
        text="Extra Large" 
        value="" 
        setValue={mockSetValue} 
        xl={true} 
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input.style.width).toBe('864px');
  });

  it('has correct input type as text', () => {
    render(
      <InputBasic 
        text="Text Input" 
        value="" 
        setValue={mockSetValue} 
      />
    );
    
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
  });
});
