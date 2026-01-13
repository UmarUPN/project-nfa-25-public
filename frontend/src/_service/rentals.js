import { API } from "../_api";

export const createRental = (payload) => {
  return API.post("/rentals", payload);
};

export const getCustomerRentals = async () => {
  const { data } = await API.get("/rentals");
  return data.data;
};

export const getRentalById = async (id) => {
  const { data } = await API.get(`/rentals/${id}`);
  return data.data;
};


export const getRentalsByUser = async (userId) => {
  const { data } = await API.get(`/rentals/user/${userId}`);
  return data.data;
};

export const showRental = async (id) => {
  try {
    const { data } = await API.get(`/rentals/${id}`);
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateRental = async (id, payload) => {
  const formData = new FormData();
  Object.keys(payload).forEach((key) => {
    formData.append(key, payload[key]);
  });
  formData.append("_method", "PUT");

  const { data } = await API.post(`/rentals/${id}`, formData);
  return data;
};


export const getAllRentals = async () => {
  const { data } = await API.get("/rentals");
  return data.data;
};

export const updateStatus = async (id, status) => {
  return API.put(`/rentals/${id}/status`, { status });
};


export const deleteRentalAdmin = async (id) => {
  return API.delete(`/rentals/${id}`);
};
