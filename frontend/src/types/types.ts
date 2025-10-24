export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  manager_id?: string;
  teams_id?: string;
}

export interface Teams {
  _id: string;
  name: string;
  description: string;
  manager_id: string;
  members: string;
}

export interface Clock {
  _id: string;
  userId: string;
  arrival_time: string;
  departure_time: string;
}
