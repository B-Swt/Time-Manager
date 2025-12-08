import store from "../store";
import {
  setEmployees,
  setManagers,
  setTeams,
  setUsers,
} from "../store/slices/loadedDataSlice";
import { loginUser as loginUserAction } from "../store/slices/userDataSlice";
import type { User } from "../types/types";

const baseUrl = "http://localhost:3000/api";

export const loginUser = async (email: string, password: string) => {
  try {
    const response = await fetch(`${baseUrl}/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const { token, user } = data.body;

    // Dispatch to Redux store
    store.dispatch(loginUserAction({ user, token }));

    return { success: true, token, user };
  } catch (error) {
    console.error("Error logging in:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Login failed"
    };
  }
};

export const createNewUser = async (payload: User) => {
  try {
    const response = await fetch(`${baseUrl}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("data :", data);
    return true;
  } catch (error) {
    console.error("Error creating user:", error);
    return false;
  }
};

export const getUsers = async () => {
  try {
    const response = await fetch(`${baseUrl}/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    store.dispatch(setUsers(data));
    store.dispatch(setManagers());
    store.dispatch(setEmployees());
    return data;
  } catch (error) {
    console.error("Error creating user:", error);
    return false;
  }
};

export const updateUser = async (id: string, payload: User) => {
  try {
    const response = await fetch(`${baseUrl}/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    await response.json();
    return true;
  } catch (error) {
    console.error("Error creating user:", error);
    return false;
  }
};

export const deleteUser = async (id: string) => {
  try {
    const response = await fetch(`${baseUrl}/users/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    await response.json();
    return true;
  } catch (error) {
    console.error("Error creating user:", error);
    return false;
  }
};

export const getTeams = async () => {
  try {
    const response = await fetch(`${baseUrl}/teams`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    store.dispatch(setTeams(data));
    return data;
  } catch (error) {
    console.error("Error creating user:", error);
    return false;
  }
};

export const fetchDataToStores = async () => {
  await getUsers();
  await getTeams();
};
