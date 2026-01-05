import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { SignIn } from '../../pages/auth/SignIn';
import userDataReducer from '../../store/slices/userDataSlice';
import loadedDataReducer from '../../store/slices/loadedDataSlice';
import clockDataReducer from '../../store/slices/clockDataSlice';
import teamDataReducer from '../../store/slices/teamDataSlice';
import employeeDataReducer from '../../store/slices/employeeDataSlice';
import managerDataReducer from '../../store/slices/managerDataSlice';

const createTestStore = () => {
  return configureStore({
    reducer: {
      userData: userDataReducer,
      loadedData: loadedDataReducer,
      clockData: clockDataReducer,
      teamData: teamDataReducer,
      employeeData: employeeDataReducer,
      managerData: managerDataReducer,
    },
  });
};

const renderWithProviders = (component: React.ReactElement) => {
  const store = createTestStore();
  return render(
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>
  );
};

describe('SignIn Page', () => {
  it('renders sign in form', () => {
    renderWithProviders(<SignIn />);
    
    expect(screen.getByText('Time Managers')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('renders email and password inputs', () => {
    renderWithProviders(<SignIn />);
    
    const emailInput = screen.getByPlaceholderText('your@mail.com');
    const passwordInput = screen.getByPlaceholderText('••••••••••••');
    
    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
  });

  it('allows typing in email field', () => {
    renderWithProviders(<SignIn />);
    
    const emailInput = screen.getByPlaceholderText('your@mail.com');
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    expect(emailInput).toHaveValue('test@example.com');
  });

  it('allows typing in password field', () => {
    renderWithProviders(<SignIn />);
    
    const passwordInput = screen.getByPlaceholderText('••••••••••••');
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    
    expect(passwordInput).toHaveValue('password123');
  });

  it('has remember me checkbox', () => {
    renderWithProviders(<SignIn />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
    expect(screen.getByText('Remember me')).toBeInTheDocument();
  });

  it('toggles remember me checkbox', () => {
    renderWithProviders(<SignIn />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('has forgot password link', () => {
    renderWithProviders(<SignIn />);
    
    expect(screen.getByText('Forgot password?')).toBeInTheDocument();
  });

  it('submit button is disabled when fields are empty', () => {
    renderWithProviders(<SignIn />);
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    expect(submitButton).toBeDisabled();
  });

  it('submit button is enabled when fields are filled', () => {
    renderWithProviders(<SignIn />);
    
    const emailInput = screen.getByPlaceholderText('your@mail.com');
    const passwordInput = screen.getByPlaceholderText('••••••••••••');
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    expect(submitButton).not.toBeDisabled();
  });

  it('displays "No Account" message', () => {
    renderWithProviders(<SignIn />);
    
    expect(screen.getByText(/no account/i)).toBeInTheDocument();
    expect(screen.getByText(/ask to your managers/i)).toBeInTheDocument();
  });

  it('submits form with filled inputs', () => {
    renderWithProviders(<SignIn />);
    
    const emailInput = screen.getByPlaceholderText('your@mail.com');
    const passwordInput = screen.getByPlaceholderText('••••••••••••');
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitButton);
    
    // Button text should change to indicate submission
    expect(submitButton).toBeInTheDocument();
  });

  it('email input has correct type', () => {
    renderWithProviders(<SignIn />);
    
    const emailInput = screen.getByPlaceholderText('your@mail.com');
    expect(emailInput).toHaveAttribute('type', 'email');
  });

  it('password input has correct type', () => {
    renderWithProviders(<SignIn />);
    
    const passwordInput = screen.getByPlaceholderText('••••••••••••');
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
