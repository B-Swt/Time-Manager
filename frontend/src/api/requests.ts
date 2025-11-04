import store from "../store";
import {
  setEmployees,
  setManagers,
  setTeams,
  setUsers,
} from "../store/slices/loadedDataSlice";

const baseUrl = "http://localhost:3000/api";

export const createNewUser = async (payload: any) => {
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
    console.error("Error fetching users:", error);
    return false;
  }
};

export const updateUser = async (id: string, payload: any) => {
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
        "Authorization": `Bearer ${store.getState().userData.token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to create team");
    }

    // Refresh teams list
    await fetchDataToStores();
    
    return await response.json();
  } catch (error) {
    console.error("Error creating team:", error);
    throw error;
  }
};

export const updateTeam = async (teamId: string, payload: { name: string; members: string[] }) => {
  try {
    const response = await fetch(`${baseUrl}/teams/${teamId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${store.getState().userData.token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to update team");
    }

    // Refresh teams list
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
        "Authorization": `Bearer ${store.getState().userData.token}`,
      },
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

export const fetchDataToStores = async () => {
  await getUsers();
  await getTeams();
};
