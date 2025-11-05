import store from "../store";
import { setClocks } from "../store/slices/clockDataSlice";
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
    console.error("Error creating user:", error);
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
    console.error("Error creating user:", error);
    return false;
  }
};

export const updateClock = async (payload: any) => {
  try {
    const response = await fetch(`${baseUrl}/clocks/`, {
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
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    store.dispatch(setClocks(data.body));
    return data;
  } catch (error) {
    console.error("Error fetching clocks:", error);
    return false;
  }
};

export const fetchDataToStores = async () => {
  await getUsers();
  await getTeams();
};
