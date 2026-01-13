import { API } from "../_api";

export const getReturns = async () => {
  const { data } = await API.get("/return-items");
  return data.data;
};

export const createReturn = async (payload) => {
  try {
    const { data } = await API.post("/return-items", payload);
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateReturn = async (id, payload) => {
  try {
    const { data } = await API.put(`/return-items/${id}`, payload);
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteReturn = async (id) => {
  try {
    await API.delete(`/return-items/${id}`);
  } catch (error) {
    console.log(error);
    throw error;
  }
};
