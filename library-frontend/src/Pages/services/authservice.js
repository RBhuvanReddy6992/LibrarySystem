// src/services/authService.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

export const signup = (userData) => {
  return axios.post(`${API_URL}/signup`, userData);
};

export const signin = (credentials) => {
  return axios.post(`${API_URL}/signin`, credentials);
};

export const logout = () => {
  localStorage.removeItem("token");
};
