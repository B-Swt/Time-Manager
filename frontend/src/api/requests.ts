import store from "../store";
import { setClocks } from "../store/slices/clockDataSlice";
import {
  setEmployees,
  setManagers,
  setTeams,
  setUsers,
  setKPIs,
} from "../store/slices/loadedDataSlice";
import { loginUser as setUser} from "../store/slices/userDataSlice";
import type { User } from "../types/types";

const baseUrl = "http://localhost:3000/api";

export const checkAuth = async () => {
  try {
    const response = await fetch(`${baseUrl}/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      return { success: false, user: null };
    }

    const data = await response.json();
    const { user } = data.body;

    store.dispatch(setUser({ user, token: null, isAuthenticated: true }));
    await getClocks();

    return { success: true, user };
  } catch (error) {
    console.error("Error checking auth:", error);
    return { success: false, user: null };
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const response = await fetch(`${baseUrl}/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const { user } = data.body;

    store.dispatch(setUser({ user, token: null, isAuthenticated: true }));
    getClocks();

    return { success: true, user };
  } catch (error) {
    console.error("Error logging in:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Login failed"
    };
  }
};

export const createNewUser = async (payload: User) => {
  console.log("Payload in createNewUser:", payload);
  try {
    const response = await fetch(`${baseUrl}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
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
      credentials: "include",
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
    console.error("Error fetching users:", error);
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
      credentials: "include",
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
      credentials: "include",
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
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    store.dispatch(setTeams(data));
    return data;
  } catch (error) {
    console.error("Error fetching teams:", error);
    return false;
  }
};

export const createTeam = async (payload: { 
  name: string; 
  description?: string; 
  manager?: string;
  members?: string[];
}) => {

  try {
    const response = await fetch(`${baseUrl}/teams`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to create team");
    }

    await fetchDataToStores();
    
    return await response.json();
  } catch (error) {
    console.error("Error creating team:", error);
    throw error;
  }
};

export const updateTeam = async (teamId: string, payload: { name: string; description?: string; manager?: string; members: string[] }) => {
  console.log("Updating team in API with ID:", teamId, "and payload:", payload);
  try {
    const response = await fetch(`${baseUrl}/teams/${teamId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to update team");
    }

    await fetchDataToStores();
    
    return await response.json();
  } catch (error) {
    console.error("Error updating team:", error);
    throw error;
  }
};

export const deleteTeam = async (teamId: string) => {
  try {
    const response = await fetch(`${baseUrl}/teams/${teamId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to delete team");
    }

    // Refresh teams list
    await fetchDataToStores();
    
    return await response.json();
  } catch (error) {
    console.error("Error deleting team:", error);
    throw error;
  }
};

export const updateClock = async (payload: any) => {
  try {
    const response = await fetch(`${baseUrl}/clocks/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error updating clock:", error);
    return false;
  }
};

export const getClocks = async () => {
  console.log("GC ok");
  try {
    const response = await fetch(`${baseUrl}/clocks`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Data fetched from getClocks:", data);
    store.dispatch(setClocks(data.body));
    return data;
  } catch (error) {
    console.error("Error fetching clocks:", error);
    return false;
  }
};

export const getKPIs = async () => {
  try {
    const response = await fetch(`${baseUrl}/kpi`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    store.dispatch(setKPIs(data.body));
    return data.body;
  } catch (error) {
    console.error("Error fetching KPIs:", error);
    return null;
  }
};

export const fetchDataToStores = async () => {
  await getUsers();
  await getTeams();
  await getKPIs();
};
