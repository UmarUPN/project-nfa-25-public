import { API } from "../_api"

export const getCategories = async () => {
  const { data } = await API.get("/categories")
  return data.data
}


export const createCategory = async (data) => {
    try {
        const response = await API.post("/categories", data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const showCategory = async (id) => {
    try {
        const { data } = await API.get(`/categories/${id}`);
        return data.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const updateCategory = async (id, data) => {
    try {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('_method', 'PUT'); 

        const response = await API.post(`/categories/${id}`, formData);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};


export const deleteCategory = async (id) => {
    try {
        await API.delete(`/categories/${id}`);
    } catch (error) {
        console.log(error);
        throw error;
    }
}