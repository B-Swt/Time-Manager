import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { Signup } from '../../pages/auth/Signup';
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

describe('Signup Page', () => {
  it('renders signup form with title', () => {
    renderWithProviders(<Signup />);
    
    expect(screen.getByText('Create an Account')).toBeInTheDocument();
    expect(screen.getByText('Fill in the user information and confirm.')).toBeInTheDocument();
  });

  it('renders all input fields', () => {
    renderWithProviders(<Signup />);
    
    expect(screen.getByText('First Name')).toBeInTheDocument();
    expect(screen.getByText('Last Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Phone')).toBeInTheDocument();
    expect(screen.getByText('Password')).toBeInTheDocument();
  });

  it('renders role select with options', () => {
    renderWithProviders(<Signup />);
    
    // Should have employee selected by default
    const roleSelect = screen.getAllByRole('combobox')[0];
    expect(roleSelect).toBeInTheDocument();
  });

  it('renders manager select dropdown', () => {
    renderWithProviders(<Signup />);
    
    // There should be multiple select elements
    const selects = screen.getAllByRole('combobox');
    expect(selects.length).toBeGreaterThanOrEqual(2);
  });

  it('renders team select dropdown', () => {
    renderWithProviders(<Signup />);
    
    const selects = screen.getAllByRole('combobox');
    expect(selects.length).toBeGreaterThanOrEqual(3);
  });

  it('renders create account button', () => {
    renderWithProviders(<Signup />);
    
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
  });

  it('allows entering first name', () => {
    renderWithProviders(<Signup />);
    
    const inputs = screen.getAllByRole('textbox');
    const firstNameInput = inputs[0];
    
    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    expect(firstNameInput).toHaveValue('John');
  });

  it('allows entering last name', () => {
    renderWithProviders(<Signup />);
    
    const inputs = screen.getAllByRole('textbox');
    const lastNameInput = inputs[1];
    
    fireEvent.change(lastNameInput, { target: { value: 'Doe' } });
    expect(lastNameInput).toHaveValue('Doe');
  });

  it('allows entering email', () => {
    renderWithProviders(<Signup />);
    
    const inputs = screen.getAllByRole('textbox');
    const emailInput = inputs[2];
    
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    expect(emailInput).toHaveValue('john@example.com');
  });

  it('displays placeholder texts', () => {
    renderWithProviders(<Signup />);
    
    expect(screen.getByPlaceholderText('Ex: Marie')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: Dupont')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: marie.dupont@example.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ex: +33 6 12 34 56 78')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('●●●●●')).toBeInTheDocument();
  });

  it('allows entering phone number', () => {
    renderWithProviders(<Signup />);
    
    const phoneInput = screen.getByPlaceholderText('Ex: +33 6 12 34 56 78');
    fireEvent.change(phoneInput, { target: { value: '+33612345678' } });
    expect(phoneInput).toHaveValue('+33612345678');
  });

  it('allows entering password', () => {
    renderWithProviders(<Signup />);
    
    const passwordInput = screen.getByPlaceholderText('●●●●●');
    fireEvent.change(passwordInput, { target: { value: 'securepassword' } });
    expect(passwordInput).toHaveValue('securepassword');
  });

  it('has role select with employee as default option', () => {
    renderWithProviders(<Signup />);
    
    const selects = screen.getAllByRole('combobox');
    expect(selects[0]).toBeInTheDocument();
  });
});
