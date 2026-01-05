import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { jest } from '@jest/globals';
import { Button } from '../../components/ui/button';

describe('Button Component', () => {
  it('renders button with correct text', () => {
    render(<Button text="Click me" />);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button text="Click me" onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has correct type attribute', () => {
    render(<Button text="Submit" type="submit" />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('defaults to type button', () => {
    render(<Button text="Default" />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button text="Disabled" disabled={true} />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('is enabled when disabled prop is false', () => {
    render(<Button text="Enabled" disabled={false} />);
    expect(screen.getByRole('button')).not.toBeDisabled();
  });

  it('does not call onClick when disabled', () => {
    const handleClick = jest.fn();
    render(<Button text="Disabled" onClick={handleClick} disabled={true} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('applies className when provided', () => {
    render(<Button text="Styled" className="custom-class" />);
    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  it('changes background color on hover when not disabled', () => {
    render(<Button text="Hover me" />);
    const button = screen.getByRole('button');
    
    fireEvent.mouseEnter(button);
    expect(button.style.backgroundColor).toBe('rgb(51, 65, 85)');
    
    fireEvent.mouseLeave(button);
    expect(button.style.backgroundColor).toBe('rgb(30, 41, 59)');
  });

  it('does not change background color on hover when disabled', () => {
    render(<Button text="Disabled hover" disabled={true} />);
    const button = screen.getByRole('button');
    
    const initialBgColor = button.style.backgroundColor;
    fireEvent.mouseEnter(button);
    expect(button.style.backgroundColor).toBe(initialBgColor);
  });
});
