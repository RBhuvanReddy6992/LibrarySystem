// src/services/userService.js
import axiosInstance from "./axiosInstance";

export const getAllUsers = () => {
  return axiosInstance.get("/users");
};

export const getUserById = (id) => {
  return axiosInstance.get(`/users/${id}`);
};

export const addUser = (user) => {
  return axiosInstance.post("/users", user);
};

export const updateUser = (id, user) => {
  return axiosInstance.put(`/users/${id}`, user);
};

export const deleteUser = (id) => {
  return axiosInstance.delete(`/users/${id}`);
};
