// src/utils/axiosInstance.js
import axios from "axios";

// ✅ Create an axios instance
const axiosInstance = axios.create({
  baseURL: "http://localhost:8082", // Remove /api to allow both login and signup
  headers: {
    "Content-Type": "application/json",
  },
});


axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
