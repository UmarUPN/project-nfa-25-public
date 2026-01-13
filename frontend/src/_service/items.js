import { API } from "../_api"

export const getItem = async () => {
  const { data } = await API.get("/items")
  return data.data
}


export const createItem = async (data) => {
    try {
        const response = await API.post("/items", data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const showItem = async (id) => {
    try {
        const { data } = await API.get(`/items/${id}`);
        return data.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const updateItem = async (id, data) => {
  try {
    data.append("_method", "PUT");

    const response = await API.post(`/items/${id}`, data, {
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


export const deleteItem = async (id) => {
    try {
        await API.delete(`/items/${id}`);
    } catch (error) {
        console.log(error);
        throw error;
    }
}