import { API } from "../_api";

export const getUsers = async () => {
  const { data } = await API.get("/users", {
    headers: {
      "Authorization": `Bearer ${localStorage.getItem('accessToken')}`
    }
  });
  return data.data
}

export const getUserById = async (id) => {
  try {
    const response = await API.get(`/users/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    throw error;
  }
};

export const createUser = async (data) => {
    try {
        const response = await API.post("/users", data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const updateUser = async (id, data) => {
  try {
    data.append("_method", "PUT");

    const response = await API.post(`/users/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteUser = async (id) => {
    try {
        await API.delete(`/users/${id}`);
    } catch (error) {
        console.log(error);
        throw error;
    }
}