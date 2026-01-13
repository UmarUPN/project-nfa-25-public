import axios from "axios";
// const url = "http://127.0.0.1:8000";
const url = "https://be-outrent-sibm3.karyakreasi.id";

export const API = axios.create({
  baseURL: `${url}/api`,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken"); 
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const bookImageStorage = `${url}/storage`;
