import { API } from "../_api"

export const getRental_detail = async () => {
  const { data } = await API.get("/rental-details")
  return data.data
}

export const getRentalDetailsByRentalId = async (rental_id) => {
  const { data } = await API.get(`/rental-details?rental_id=${rental_id}`);
  return data.data;
};

export const createRental_detail = async (data) => {
    try {
        const response = await API.post("/rental-details", data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const showRental_detail = async (id) => {
    try {
        const { data } = await API.get(`/rental-details/${id}`);
        return data.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const updateRental_detail= async (id, data) => {
    try {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('_method', 'PUT'); 

        const response = await API.post(`/rental-details/${id}`, formData);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};


export const deleteRental_detail = async (id) => {
    try {
        await API.delete(`/rental-details/${id}`);
    } catch (error) {
        console.log(error);
        throw error;
    }
}