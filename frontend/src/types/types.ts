export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  password?: string;
  phoneNumber: string;
  department?: string;
  manager?: string;
  managerId?: string;
  team?: string;
}

export interface Teams {
  _id: string;
  name: string;
  description: string;
  manager: string;
  managerId?: string;
  members: string[];
}

export interface Clock {
  userId: string;
  userFirstName?: string;
  userLastName?: string;
  arrival_time?: string;
  departure_time?: string;
}

export interface Manager {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  phoneNumber: string;
  department?: string;
}

export interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  phoneNumber: string;
  manager?: string;
  managerId?: string;
  team?: string;
}

export interface Team {
  _id: string;
  name: string;
}
export interface UserDataState {
  user: {
    _id: string | null;
    firstName: string | null;
    lastName: string | null;
    email: string | null;
    phoneNumber: string | null;
    role: string | null;
  };
  isAuthenticated: boolean;
  token: string | null;
}

export interface KPIs {
  totalClocks: number;
  totalUsers: number;
  totalTeams: number;
  recentClocks: number;
  avgClocksPerUser: number;
  usersByRole: Record<string, number>;
}

export interface LoadedDataDetail {
  users: User[];
  teams: Teams[];
  managers: User[];
  employees: Employee[];
  kpis: KPIs | null;
}

export interface LoadedDataState {
  detail: LoadedDataDetail;
}