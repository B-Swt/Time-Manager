import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { jest } from '@jest/globals';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { Sidebar } from '../../components/Sidebar';
import userDataReducer from '../../store/slices/userDataSlice';
import loadedDataReducer from '../../store/slices/loadedDataSlice';
import clockDataReducer from '../../store/slices/clockDataSlice';
import teamDataReducer from '../../store/slices/teamDataSlice';
import employeeDataReducer from '../../store/slices/employeeDataSlice';
import managerDataReducer from '../../store/slices/managerDataSlice';

const createTestStore = (userRole: string = 'employee') => {
  return configureStore({
    reducer: {
      userData: userDataReducer,
      loadedData: loadedDataReducer,
      clockData: clockDataReducer,
      teamData: teamDataReducer,
      employeeData: employeeDataReducer,
      managerData: managerDataReducer,
    },
    preloadedState: {
      userData: {
        user: {
          _id: '123',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
          phoneNumber: '1234567890',
          role: userRole,
        },
        isAuthenticated: true,
        token: 'test-token',
      },
    },
  });
};

const renderWithProviders = (userRole: string = 'employee', onCollapseChange?: (isCollapsed: boolean) => void) => {
  const store = createTestStore(userRole);
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Sidebar onCollapseChange={onCollapseChange} />
      </MemoryRouter>
    </Provider>
  );
};

describe('Sidebar Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the sidebar with title', () => {
    renderWithProviders();
    
    expect(screen.getByText('Time Manager')).toBeInTheDocument();
  });

  it('displays user initials in avatar', () => {
    renderWithProviders();
    
    // JD for John Doe
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('displays user name', () => {
    renderWithProviders();
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('displays user role', () => {
    renderWithProviders('employee');
    
    expect(screen.getByText('employee')).toBeInTheDocument();
  });

  it('renders Dashboard link', () => {
    renderWithProviders();
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('renders Logout button', () => {
    renderWithProviders();
    
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });

  it('shows Clocks link for employees', () => {
    renderWithProviders('employee');
    
    expect(screen.getByText('Clocks')).toBeInTheDocument();
  });

  it('shows Teams link for managers', () => {
    renderWithProviders('manager');
    
    expect(screen.getByText('Teams')).toBeInTheDocument();
  });

  it('shows Users link for managers', () => {
    renderWithProviders('manager');
    
    expect(screen.getByText('Users')).toBeInTheDocument();
  });

  it('does not show Teams link for employees', () => {
    renderWithProviders('employee');
    
    expect(screen.queryByText('Teams')).not.toBeInTheDocument();
  });

  it('does not show Users link for employees', () => {
    renderWithProviders('employee');
    
    expect(screen.queryByText('Users')).not.toBeInTheDocument();
  });

  it('does not show Clocks link for managers', () => {
    renderWithProviders('manager');
    
    expect(screen.queryByText('Clocks')).not.toBeInTheDocument();
  });

  it('dashboard button is clickable', () => {
    renderWithProviders();
    
    const dashboardButton = screen.getByText('Dashboard');
    expect(dashboardButton).toBeInTheDocument();
    fireEvent.click(dashboardButton);
    // No error means navigation was triggered
  });

  it('teams button is clickable (manager)', () => {
    renderWithProviders('manager');
    
    const teamsButton = screen.getByText('Teams');
    expect(teamsButton).toBeInTheDocument();
    fireEvent.click(teamsButton);
    // No error means navigation was triggered
  });

  it('users button is clickable (manager)', () => {
    renderWithProviders('manager');
    
    const usersButton = screen.getByText('Users');
    expect(usersButton).toBeInTheDocument();
    fireEvent.click(usersButton);
    // No error means navigation was triggered
  });

  it('clocks button is clickable (employee)', () => {
    renderWithProviders('employee');
    
    const clocksButton = screen.getByText('Clocks');
    expect(clocksButton).toBeInTheDocument();
    fireEvent.click(clocksButton);
    // No error means navigation was triggered
  });

  it('logout button is clickable', () => {
    renderWithProviders();
    
    const logoutButton = screen.getByText('Logout');
    expect(logoutButton).toBeInTheDocument();
    fireEvent.click(logoutButton);
    // No error means logout was triggered
  });

  it('toggles collapse state when toggle button is clicked', () => {
    const mockOnCollapseChange = jest.fn();
    renderWithProviders('employee', mockOnCollapseChange);
    
    // Find and click the toggle button
    const toggleButton = screen.getByTitle('Collapse sidebar');
    fireEvent.click(toggleButton);
    
    expect(mockOnCollapseChange).toHaveBeenCalledWith(true);
  });

  it('expands sidebar when toggle button is clicked again', () => {
    const mockOnCollapseChange = jest.fn();
    renderWithProviders('employee', mockOnCollapseChange);
    
    const toggleButton = screen.getByTitle('Collapse sidebar');
    
    // Collapse
    fireEvent.click(toggleButton);
    expect(mockOnCollapseChange).toHaveBeenCalledWith(true);
    
    // Expand (button title changes)
    fireEvent.click(screen.getByTitle('Expand sidebar'));
    expect(mockOnCollapseChange).toHaveBeenCalledWith(false);
  });

  it('displays manager role for managers', () => {
    renderWithProviders('manager');
    
    expect(screen.getByText('manager')).toBeInTheDocument();
  });
});
