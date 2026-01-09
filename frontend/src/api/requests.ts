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

const baseUrl = "/api";

// Helper: safely parse JSON responses and fall back to text when malformed
const parseJsonSafe = async (response: Response) => {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
};

const extractUser = (data: any) => data?.body?.user || data?.user || data?.User;
const extractArray = (data: any) => data?.body ?? data;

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

    const data = await parseJsonSafe(response);
    const user = extractUser(data);
    if (!user) {
      throw new Error("Missing user in response");
    }

    store.dispatch(setUser({ user, token: null, isAuthenticated: true }));
    await getClocks();

    return { success: true, user };
  } catch (error) {
    // Silently fail on startup - normal if not authenticated yet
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    const data = await parseJsonSafe(response);
    const user = extractUser(data);
    if (!user) {
      throw new Error("Missing user in response");
    }

    store.dispatch(setUser({ user, token: null, isAuthenticated: true }));
    getClocks();

    return { success: true, user };
  } catch (error) {
    // Minimal logging to avoid exposing auth details
    const message = error instanceof Error ? error.message : "Login failed";
    console.debug("Login attempt failed");
    return {
      success: false,
      error: message
    };
  }
};

export const createNewUser = async (payload: User) => {
  // Don't log full payload - contains sensitive user data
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    const data = await parseJsonSafe(response);
    return !!data;
  } catch (error) {
    // Don't expose account creation errors in console
    console.debug("Account creation attempt");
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    const data = extractArray(await parseJsonSafe(response));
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    await parseJsonSafe(response);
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    await parseJsonSafe(response);

    // Refresh users list
    const users = await getUsers();
    store.dispatch(setUsers(users as any));
    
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    const data = extractArray(await parseJsonSafe(response));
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || "Failed to create team";
      throw new Error(message);
    }

    await fetchDataToStores();

    return await parseJsonSafe(response);
  } catch (error) {
    console.error("Error creating team:", error);
    throw error;
  }
};

export const updateTeam = async (teamId: string, payload: { name: string; description?: string; manager?: string; members: string[] }) => {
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || "Failed to update team";
      throw new Error(message);
    }

    await fetchDataToStores();

    return await parseJsonSafe(response);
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || "Failed to delete team";
      throw new Error(message);
    }

    // Refresh teams list
    await fetchDataToStores();

    return await parseJsonSafe(response);
  } catch (error) {
    console.error("Error deleting team:", error);
    throw error;
  }
};

export const updateClock = async (payload: { userId: string; arrival_time?: string; departure_time?: string }) => {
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    const data = await parseJsonSafe(response);
    return data;
  } catch (error) {
    console.error("Error updating clock:", error);
    return false;
  }
};

export const getClocks = async () => {
  try {
    const response = await fetch(`${baseUrl}/clocks`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    const data = await parseJsonSafe(response);
    store.dispatch(setClocks(data?.body ?? data));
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
      const errorData = await parseJsonSafe(response);
      const message = (errorData as any)?.message || `HTTP error! status: ${response.status}`;
      throw new Error(message);
    }

    const data = await parseJsonSafe(response);
    const body = data?.body ?? data;
    store.dispatch(setKPIs(body));
    return body;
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
