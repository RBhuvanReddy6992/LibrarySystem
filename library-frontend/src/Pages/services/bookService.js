// src/services/bookService.js
import axiosInstance from "./axiosInstance";

// Get all books
export const getAllBooks = () => {
  return axiosInstance.get("/api/library");
};

// Get book by ISBN
export const getBookByIsbn = (isbn) => {
  return axiosInstance.get(`/api/library/isbn/${isbn}`);
};

// Add new book
export const addBook = (book) => {
  return axiosInstance.post("/api/library", book);
};

// Update book by ISBN
export const updateBook = (isbn, book) => {
  return axiosInstance.put(`/api/library/isbn/${isbn}`, book);
};

// Delete book by ISBN
export const deleteBook = (isbn) => {
  return axiosInstance.delete(`/api/library/${isbn}`);
};

// Get books paginated
export const getBooksPaginated = (page, size) => {
  return axiosInstance.get(`/api/library/paginated?page=${page}&size=${size}`);
};
